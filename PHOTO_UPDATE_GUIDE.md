# Updating website photos

No logins, no builds. Your photos live in one folder on your Mac:

```
~/Pictures/SenPicta-Gallery/
  landscape/   portrait/   macro/   nightscape/   street/
```

## Add, replace or remove photos

1. Drop JPG, PNG, WebP, TIFF, DNG or HEIC files into the style folder they belong to. Delete a file to remove it from the site.
2. In Terminal, from the project folder:

```bash
npm run photos:push
```

That resizes the photos to web size, updates the gallery list, commits and pushes. Vercel redeploys automatically in about a minute.

## Preview first (don't publish yet)

```bash
npm run photos     # prepares photos only
npm run dev        # open the local address printed in the terminal, then /portfolio
```

When you're happy, run `npm run photos:push`.

## Notes

- Photos are sorted by filename in descending order. Use `YYYY-MM-DD` at the start of filenames to show the newest dates first.
- DNG and HEIC files are converted automatically (macOS only).
- Originals are never touched or uploaded; only resized copies (about 2000px wide) go in `public/photos/`.
- Keep all five style folders, even if empty. If a folder is missing or a photo cannot be processed, the update stops without publishing or removing gallery photos. Correct the reported problem and retry.
- Publishing stops if other unrelated files are staged in Git, so they cannot accidentally be included in the photo commit.
- To use a different drop folder: `SENPICTA_PHOTOS=/path/to/folder npm run photos`.
