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
- Originals are never touched or uploaded; only resized copies (up to 2000px on the longest side) go in `public/photos/`.
- Keep all five style folders, even if empty. If a folder is missing or a photo cannot be processed, the update stops without publishing or removing gallery photos. Correct the reported problem and retry.
- Publishing stops if other unrelated files are staged in Git, so they cannot accidentally be included in the photo commit.
- To use a different drop folder: `SENPICTA_PHOTOS=/path/to/folder npm run photos`.

## Paid download requests

For non-portrait photos, visitors can choose **Paid Download** in the photo viewer, enter an offer in USD or INR, and send their contact details through the existing CAPTCHA-protected contact form. The email identifies the photo and offered amount. You decide whether to accept, and arrange payment and delivery yourself; the website does not take payment or deliver a file automatically. Portraits do not offer paid downloads.

Right-clicking a non-portrait gallery image opens the offer form. Portraits suppress the image's right-click menu without showing an offer. Dragging is discouraged for all gallery images, but visitors can still save or screenshot anything shown in a browser, including portraits. Public previews are also accessible in Git history, old deployments, caches, or copies.
