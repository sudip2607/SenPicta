#!/usr/bin/env node
// Turns the photos in your drop folder into web-ready images + a gallery list.
//
//   npm run photos            -> optimize + update the gallery
//   npm run photos -- --push  -> same, then commit and push (Vercel redeploys)
//
// Drop folder: ~/Pictures/SenPicta-Gallery/{landscape,portrait,macro,nightscape,street}
// Override with: SENPICTA_PHOTOS=/some/folder npm run photos

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = process.env.SENPICTA_PHOTOS || path.join(os.homedir(), "Pictures", "SenPicta-Gallery");
const outRoot = path.join(root, "public", "photos");
const dataFile = path.join(root, "src", "data", "gallery.json");
const STYLES = ["landscape", "portrait", "macro", "nightscape", "street"];
const EXT = /\.(jpe?g|png|webp|tiff?|dng|heic|heif)$/i;
const NEEDS_CONVERT = /\.(dng|heic|heif)$/i;
const FULL = 2000;
const THUMB = 700;

const slug = (s) =>
  s.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "photo";

if (!fs.existsSync(source)) {
  console.error(`Drop folder not found: ${source}`);
  process.exit(1);
}

const gallery = {};
let made = 0;
let skipped = 0;
let removed = 0;

for (const style of STYLES) {
  const inDir = path.join(source, style);
  const outDir = path.join(outRoot, style);
  fs.mkdirSync(outDir, { recursive: true });
  gallery[style] = [];

  const files = fs.existsSync(inDir)
    ? fs.readdirSync(inDir).filter((f) => EXT.test(f) && !f.startsWith(".")).sort().reverse()
    : [];
  const wanted = new Set();
  const used = new Set();

  for (const file of files) {
    let name = slug(file);
    while (used.has(name)) name += "-2";
    used.add(name);

    const full = `${name}.webp`;
    const thumb = `${name}-thumb.webp`;
    wanted.add(full).add(thumb);

    const src = path.join(inDir, file);
    const fullPath = path.join(outDir, full);
    const thumbPath = path.join(outDir, thumb);
    const stamp = fs.statSync(src).mtimeMs;
    const upToDate =
      fs.existsSync(fullPath) && fs.existsSync(thumbPath) && fs.statSync(fullPath).mtimeMs >= stamp;

    let meta;
    try {
      if (upToDate) {
        meta = await sharp(fullPath).metadata();
        skipped++;
      } else {
        let input = src;
        let tmp = null;
        if (NEEDS_CONVERT.test(file)) {
          // sharp can't read raw/HEIC; macOS sips converts them to a temporary JPEG
          tmp = path.join(os.tmpdir(), `senpicta-${process.pid}-${name}.jpg`);
          execSync(`sips -s format jpeg -s formatOptions 92 "${src}" --out "${tmp}"`, { stdio: "ignore" });
          input = tmp;
        }
        const img = sharp(input, { limitInputPixels: false, unlimited: true }).rotate();
        await img.clone().resize({ width: FULL, height: FULL, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(fullPath);
        await img.clone().resize({ width: THUMB, withoutEnlargement: true }).webp({ quality: 75 }).toFile(thumbPath);
        meta = await sharp(fullPath).metadata();
        if (tmp) fs.unlinkSync(tmp);
        made++;
        console.log(`  + ${style}/${file}`);
      }
    } catch (err) {
      console.warn(`  ! Skipped ${style}/${file}: ${err.message}`);
      continue;
    }

    gallery[style].push({
      src: `/photos/${style}/${full}`,
      thumb: `/photos/${style}/${thumb}`,
      width: meta.width,
      height: meta.height,
      alt: file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ")
    });
  }

  // Remove web copies whose source photo was deleted from the drop folder
  for (const f of fs.readdirSync(outDir)) {
    if (f.endsWith(".webp") && !wanted.has(f)) {
      fs.unlinkSync(path.join(outDir, f));
      removed++;
    }
  }
}

fs.mkdirSync(path.dirname(dataFile), { recursive: true });
fs.writeFileSync(dataFile, JSON.stringify(gallery, null, 2) + "\n");

const total = Object.values(gallery).reduce((n, a) => n + a.length, 0);
console.log(`\nGallery ready: ${total} photos (${made} new, ${skipped} unchanged, ${removed} removed)`);
for (const s of STYLES) console.log(`  ${s.padEnd(11)} ${gallery[s].length}`);

if (process.argv.includes("--push")) {
  try {
    execSync("git add public/photos src/data/gallery.json", { cwd: root, stdio: "inherit" });
    const dirty = execSync("git status --porcelain public/photos src/data/gallery.json", { cwd: root }).toString().trim();
    if (!dirty) {
      console.log("\nNothing changed - nothing to publish.");
    } else {
      execSync('git commit -m "Update gallery photos"', { cwd: root, stdio: "inherit" });
      execSync("git push", { cwd: root, stdio: "inherit" });
      console.log("\nPublished. Vercel will redeploy in about a minute.");
    }
  } catch {
    console.error("\nPublishing failed - photos are prepared locally; check git and try again.");
    process.exit(1);
  }
}
