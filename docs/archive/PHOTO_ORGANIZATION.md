# 📸 PHOTO ORGANIZATION GUIDE

## Quick Start: Organize Your iCloud Photos

### Step 1: Find Your iCloud Photos

Your iCloud photos are likely in:
```
~/Library/Mobile Documents/com~apple~CloudDocs/
```

Or check your Downloads folder, Desktop, or Documents.

**Run this to find them**:
```bash
# Find all jpg/png files on Mac
find ~ -name "*.jpg" -o -name "*.jpeg" -o -name "*.png" 2>/dev/null | head -20
```

Tell me where most photos are located!

---

### Step 2: Use Auto-Organization Script

Once you find your photos, run:

```bash
cd /Users/sudipsen/Documents/Visual\ Studio_All\ Work/SenPicta/SenPicta

# Make script executable
chmod +x scripts/organize-photos.sh

# Run with your photo directory
./scripts/organize-photos.sh "/path/to/your/photos"
```

**Example**:
```bash
./scripts/organize-photos.sh "/Users/sudipsen/Downloads"
```

This will:
✅ Create folder structure: `photos/landscape/`, `photos/portrait/`, etc.
✅ Copy photos from source directory
✅ Organize by filename pattern
✅ Show you results

---

### Step 3: Manual Review & Adjust

The script organizes by filename, so:

**If filename contains**:
- `landscape`, `wide`, `wideangle` → `photos/landscape/`
- `portrait`, `vertical` → `photos/portrait/`
- `macro`, `close` → `photos/macro/`
- `night`, `nightscape`, `dark` → `photos/nightscape/`
- `street`, `urban`, `city` → `photos/street/`
- Anything else → `photos/other/`

**What to do**:
1. After script runs, check each folder
2. If photos are in wrong category, drag them to correct folder
3. For `other/` folder, manually sort into appropriate categories

---

### Step 4: Naming Recommendation (Optional but Helpful)

For future photos, use names like:
```
landscape-sunset-01.jpg          (goes to landscape/)
portrait-person-smiling.jpg      (goes to portrait/)
macro-flower-closeup.jpg         (goes to macro/)
nightscape-stars.jpg             (goes to nightscape/)
street-urban-street-01.jpg       (goes to street/)
```

This makes auto-organization perfect!

---

## 📁 Final Structure You'll Have

```
SenPicta/
└── photos/
    ├── landscape/
    │   ├── sunset-01.jpg
    │   ├── mountain-02.jpg
    │   └── ...
    ├── portrait/
    │   ├── person-01.jpg
    │   └── ...
    ├── macro/
    │   └── ...
    ├── nightscape/
    │   └── ...
    ├── street/
    │   └── ...
    └── other/
        └── (anything unclassified)
```

---

## ✨ QUICK COMMANDS

**Find photos on your Mac**:
```bash
find ~ -type f \( -name "*.jpg" -o -name "*.png" \) 2>/dev/null | head -20
```

**Run organization script**:
```bash
./scripts/organize-photos.sh "/Users/sudipsen/YOUR_PHOTO_PATH"
```

**Check what was organized**:
```bash
ls -la photos/
ls -la photos/landscape/
ls -la photos/portrait/
# etc...
```

**Count photos**:
```bash
find photos -type f | wc -l
```

---

## 🎯 NEXT STEPS

1. ✅ Find your iCloud photo location
2. ✅ Run the organization script
3. ✅ Review and manually adjust categories
4. ✅ Tell me when complete

Then we'll:
- Create `gallery.json` with photo metadata
- Build the automated image optimizer
- Get photos ready for website
