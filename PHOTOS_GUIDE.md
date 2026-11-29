# 📸 SenPicta Photos Management Guide

## Current Photo Library

**Total Photos:** 2,272  
**Primary Location:** `photos/other/`

### Folder Structure
```
photos/
├── landscape/     → Wide angle, panoramic photos
├── portrait/      → Vertical/portrait oriented photos
├── macro/         → Close-up, detail shots
├── nightscape/    → Night sky, low-light photography
├── street/        → Urban, street photography
├── other/         → All other photos (currently: 2,272)
└── originals/     → High-res masters (never committed to git)
```

## How to Use Photos in Gallery

### For the Homepage/Portfolio
1. Select best photos from `photos/other/`
2. Create subfolders by gallery name or date
3. Update `src/data/portfolio.js` with photo URLs

### For the Website Redesign
When we update the gallery pages, we'll:
1. Create category folders (landscapes, portraits, etc.)
2. Move photos from `photos/other/` to relevant category
3. Use Cloudinary for optimization (optional) or serve directly

## Photo Organization Tips

### Manual Organization
If you want to reorganize photos by type:
```bash
# Move photos to appropriate categories
mv photos/other/[photo] photos/landscape/
mv photos/other/[photo] photos/portrait/
# etc.
```

### Adding New Photos
1. Save photos to `~/Downloads/`
2. Run: `bash scripts/organize-photos.sh ~/Downloads`
3. Move organized photos to `photos/[category]/`

## Notes
- Photos in `photos/originals/` are NOT committed to git (security)
- Raw files (.PSD, .RAW) are NOT committed to git
- Keep high-resolution originals on external drive or iCloud
- Website loads photos from `photos/` folder in development

---

**Next Step:** Choose design theme for HOUR 4 ✨
