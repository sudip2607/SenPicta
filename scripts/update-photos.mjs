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
import { execFileSync } from "node:child_process";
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

for (const style of STYLES) {
  const inDir = path.join(source, style);
  if (!fs.existsSync(inDir) || !fs.statSync(inDir).isDirectory()) {
    console.error(`Photo folder missing: ${inDir}. No gallery changes were made.`);
    process.exit(1);
  }
}

const gallery = {};
let made = 0;
let skipped = 0;
let removed = 0;
const failures = [];
const wantedByStyle = {};
fs.mkdirSync(outRoot, { recursive: true });
const stagingDir = fs.mkdtempSync(path.join(outRoot, ".update-"));

try {
  for (const style of STYLES) {
    const inDir = path.join(source, style);
    const outDir = path.join(outRoot, style);
    fs.mkdirSync(outDir, { recursive: true });
    gallery[style] = [];

    const files = fs.readdirSync(inDir).filter((f) => EXT.test(f) && !f.startsWith(".")).sort().reverse();
    const wanted = new Set();
    wantedByStyle[style] = wanted;
    const used = new Set();

    for (const file of files) {
      let name = slug(file);
      while (used.has(name)) name += "-2";
      used.add(name);

      const full = `${name}.webp`;
      const thumb = `${name}-thumb.webp`;
      if (wanted.has(full) || wanted.has(thumb)) {
        console.error(`  ! Conflicting output names for ${style}/${file}. Rename the photo and retry.`);
        failures.push(`${style}/${file}`);
        continue;
      }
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
          const stageStyle = path.join(stagingDir, style);
          fs.mkdirSync(stageStyle, { recursive: true });
          const stagedFull = path.join(stageStyle, full);
          const stagedThumb = path.join(stageStyle, thumb);
          try {
            if (NEEDS_CONVERT.test(file)) {
              tmp = path.join(stageStyle, `${name}.jpg`);
              execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "92", src, "--out", tmp], { stdio: "pipe" });
              input = tmp;
            }
            const img = sharp(input, { limitInputPixels: false, unlimited: true }).rotate();
            await img.clone().resize({ width: FULL, height: FULL, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(stagedFull);
            await img.clone().resize({ width: THUMB, withoutEnlargement: true }).webp({ quality: 75 }).toFile(stagedThumb);
            meta = await sharp(stagedFull).metadata();
          } finally {
            if (tmp && fs.existsSync(tmp)) fs.unlinkSync(tmp);
          }
          made++;
          console.log(`  + ${style}/${file}`);
        }
      } catch (err) {
        console.error(`  ! Failed ${style}/${file}: ${err.message}`);
        failures.push(`${style}/${file}`);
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

  }

  if (failures.length) {
    console.error(`\n${failures.length} photo(s) failed. Gallery not updated or published.`);
    process.exitCode = 1;
  } else {
    for (const style of STYLES) {
      const outDir = path.join(outRoot, style);
      const stagedStyle = path.join(stagingDir, style);
      if (fs.existsSync(stagedStyle)) {
        for (const file of fs.readdirSync(stagedStyle)) {
          fs.renameSync(path.join(stagedStyle, file), path.join(outDir, file));
        }
      }
      for (const f of fs.readdirSync(outDir)) {
        if (f.endsWith(".webp") && !wantedByStyle[style].has(f)) {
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
        const staged = execFileSync("git", ["diff", "--cached", "--name-only", "-z"], { cwd: root }).toString().split("\0").filter(Boolean);
        if (staged.some((file) => !file.startsWith("public/photos/") && file !== "src/data/gallery.json")) {
          throw new Error("Unrelated staged changes found. Unstage or commit them before publishing photos.");
        }
        execFileSync("git", ["add", "public/photos", "src/data/gallery.json"], { cwd: root, stdio: "inherit" });
        const dirty = execFileSync("git", ["status", "--porcelain", "public/photos", "src/data/gallery.json"], { cwd: root }).toString().trim();
        if (!dirty) {
          console.log("\nNothing changed - nothing to publish.");
        } else {
          execFileSync("git", ["commit", "-m", "Update gallery photos", "-m", "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"], { cwd: root, stdio: "inherit" });
          execFileSync("git", ["push"], { cwd: root, stdio: "inherit" });
          console.log("\nPublished. Vercel will redeploy in about a minute.");
        }
      } catch (error) {
        console.error(`\nPublishing failed - photos are prepared locally: ${error.message}`);
        process.exitCode = 1;
      }
    }
  }
} finally {
  fs.rmSync(stagingDir, { recursive: true, force: true });
}
