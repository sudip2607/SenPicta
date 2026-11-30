import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const styles = ["landscape", "portrait", "macro", "nightscape", "street"];

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "senpicta-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dir, "scripts"));
  fs.mkdirSync(path.join(dir, "src", "data"), { recursive: true });
  fs.mkdirSync(path.join(dir, "public", "photos", "landscape"), { recursive: true });
  fs.copyFileSync(path.join(root, "scripts", "update-photos.mjs"), path.join(dir, "scripts", "update-photos.mjs"));
  fs.symlinkSync(path.join(root, "node_modules"), path.join(dir, "node_modules"), "dir");
  for (const style of styles) fs.mkdirSync(path.join(dir, "source", style), { recursive: true });
  fs.writeFileSync(path.join(dir, "src", "data", "gallery.json"), "original gallery\n");
  fs.writeFileSync(path.join(dir, "public", "photos", "landscape", "old.webp"), "old image");
  return dir;
}

function run(dir, ...args) {
  return spawnSync(process.execPath, [path.join(dir, "scripts", "update-photos.mjs"), ...args], {
    cwd: dir,
    env: { ...process.env, SENPICTA_PHOTOS: path.join(dir, "source") },
    encoding: "utf8"
  });
}

test("missing category leaves the existing gallery and photos untouched", (t) => {
  const dir = fixture(t);
  fs.rmdirSync(path.join(dir, "source", "street"));
  const result = run(dir);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Photo folder missing/);
  assert.equal(fs.readFileSync(path.join(dir, "src", "data", "gallery.json"), "utf8"), "original gallery\n");
  assert.equal(fs.readFileSync(path.join(dir, "public", "photos", "landscape", "old.webp"), "utf8"), "old image");
});

test("conversion failure leaves the existing gallery and photos untouched", async (t) => {
  const dir = fixture(t);
  await sharp({ create: { width: 10, height: 10, channels: 3, background: "red" } }).png()
    .toFile(path.join(dir, "source", "landscape", "2025-01-01-valid.png"));
  fs.writeFileSync(path.join(dir, "source", "landscape", "2024-01-01-invalid.jpg"), "not an image");
  const result = run(dir, "--push");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Gallery not updated or published/);
  assert.equal(fs.readFileSync(path.join(dir, "src", "data", "gallery.json"), "utf8"), "original gallery\n");
  assert.deepEqual(fs.readdirSync(path.join(dir, "public", "photos", "landscape")), ["old.webp"]);
  assert.equal(fs.readdirSync(path.join(dir, "public", "photos")).some((name) => name.startsWith(".update-")), false);
});

test("conflicting thumbnail filenames do not overwrite gallery photos", async (t) => {
  const dir = fixture(t);
  const image = await sharp({ create: { width: 10, height: 10, channels: 3, background: "red" } }).png().toBuffer();
  for (const name of ["photo.png", "photo-thumb.png"]) {
    fs.writeFileSync(path.join(dir, "source", "landscape", name), image);
  }
  const result = run(dir);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Conflicting output names/);
  assert.equal(fs.readFileSync(path.join(dir, "src", "data", "gallery.json"), "utf8"), "original gallery\n");
  assert.deepEqual(fs.readdirSync(path.join(dir, "public", "photos", "landscape")), ["old.webp"]);
});

test("successful update orders new images and removes obsolete web copies", async (t) => {
  const dir = fixture(t);
  const image = await sharp({ create: { width: 10, height: 10, channels: 3, background: "red" } }).png().toBuffer();
  for (const date of ["2024-01-01", "2025-01-01"]) {
    fs.writeFileSync(path.join(dir, "source", "landscape", `${date}.png`), image);
  }
  const result = run(dir);
  assert.equal(result.status, 0, result.stderr);
  const gallery = JSON.parse(fs.readFileSync(path.join(dir, "src", "data", "gallery.json"), "utf8"));
  assert.match(gallery.landscape[0].src, /2025-01-01/);
  assert.match(gallery.landscape[1].src, /2024-01-01/);
  assert.equal(fs.existsSync(path.join(dir, "public", "photos", "landscape", "old.webp")), false);
});

test("publishing refuses to include unrelated staged files", (t) => {
  const dir = fixture(t);
  execFileSync("git", ["init", "-q"], { cwd: dir });
  fs.writeFileSync(path.join(dir, "unrelated.txt"), "unrelated");
  execFileSync("git", ["add", "unrelated.txt"], { cwd: dir });
  const result = run(dir, "--push");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unrelated staged changes found/);
  assert.equal(execFileSync("git", ["diff", "--cached", "--name-only"], { cwd: dir, encoding: "utf8" }).trim(), "unrelated.txt");
});
