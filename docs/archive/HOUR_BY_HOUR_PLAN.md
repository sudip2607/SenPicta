# ⏰ 6-HOUR AGGRESSIVE ACTION PLAN

**Start Time**: 13:48  
**Target Completion**: 19:48  

---

## 🎯 HOUR 1 (13:48-14:48): SECURITY ROTATION

### What You Do (While I prep next steps):

1. **Rotate Cloudinary Keys** (5 mins)
   - Go to: https://cloudinary.com/console/settings/security
   - Login
   - Click "Regenerate" on API Key
   - Save new key (don't share)

2. **Rotate EmailJS Keys** (5 mins)
   - Go to: https://dashboard.emailjs.com/admin/account
   - Login
   - Create new API key / invalidate old one
   - Copy new public key

3. **Create Formspree Account** (5 mins)
   - Go to: https://formspree.io
   - Create FREE account
   - Verify email
   - Create form → Copy Form ID

4. **Setup hCaptcha** (5 mins)
   - Go to: https://dashboard.hcaptcha.com
   - Create FREE account
   - Create site
   - Copy Site Key + Secret Key

**Output**: You have 4 sets of new credentials

**Report Back With**:
- ✅ Cloudinary: New API Key
- ✅ EmailJS: New Public Key (or N/A if removing)
- ✅ Formspree: Form ID
- ✅ hCaptcha: Site Key + Secret Key

---

## 🔥 HOUR 2 (14:48-15:48): CODE CLEANUP + PACKAGES

### What You Do:

**Step 1**: Remove old files (5 mins)
```bash
cd /Users/sudipsen/Documents/Visual\ Studio_All\ Work/SenPicta/SenPicta

rm src/Pages/Corrupted_Portfolio.jsx
rm src/Pages/Portfolio_working.jsx
rm src/integrations/Core.jsx
rm cloudinary-photos-old.cjs
rm api/cloudinary-photos-old.js

git add .
git commit -m "🗑️ Remove: Old/corrupted portfolio files"
```

**Step 2**: Remove unused packages (5 mins)
```bash
npm uninstall cloudinary @paypal/react-paypal-js emailjs-com cors morgan express

npm update

git add package.json package-lock.json
git commit -m "🗑️ Remove: Unused Cloudinary, PayPal, EmailJS dependencies"
```

**Step 3**: Check for errors (3 mins)
```bash
npm audit

# Fix any critical vulnerabilities
npm audit fix
```

**Step 4**: Verify build (5 mins)
```bash
npm run build

# Check for errors - report to me if any!
```

**Output**: Clean, lightweight package.json with only needed dependencies

---

## 📸 HOUR 3 (15:48-16:48): PHOTO ORGANIZATION

### What You Do:

**Step 1**: Find your iCloud photos (5 mins)
```bash
# Find your photos
find ~ -name "*.jpg" -o -name "*.png" 2>/dev/null | head -20

# Tell me the MOST COMMON PATH
# (e.g., ~/Downloads, ~/Pictures, ~/Library/Mobile Documents, etc)
```

**Step 2**: Run organization script (10 mins)
```bash
cd /Users/sudipsen/Documents/Visual\ Studio_All\ Work/SenPicta/SenPicta

chmod +x scripts/organize-photos.sh

./scripts/organize-photos.sh "/YOUR_ICLOUD_PHOTO_PATH"

# This creates photos/landscape/, photos/portrait/, etc.
# And copies your photos automatically!
```

**Step 3**: Review and fix (10 mins)
- Check `photos/landscape/`, `photos/portrait/`, etc.
- Move any misclassified photos to correct folder
- Delete duplicates if any

**Step 4**: Count photos (5 mins)
```bash
find photos -type f | wc -l

# Tell me total count!
```

**Output**: Organized photo folders ready for processing

---

## 🎨 HOUR 4 (16:48-17:48): DESIGN SYSTEM SETUP

### What You Do:

**Step 1**: Choose design theme (5 mins)
- Read `DESIGN_SYSTEM.md`
- Choose: Dark+Gold (recommended), Light+Navy, or Bold+Vibrant
- **Reply with choice**

**Step 2**: I'll update Tailwind config (10 mins)
- I update `tailwind.config.js` with colors
- I create design tokens
- I test it works

**Step 3**: Update global CSS (10 mins)
- Update `src/index.css` with new theme
- Create CSS variables
- Test locally

**Step 4**: Verify & commit (5 mins)
```bash
npm run dev

# Check colors in browser
# Tell me if looks good!

git add .
git commit -m "🎨 Design: Update theme to [Your Choice]"
```

**Output**: New color system ready for components

---

## 🏠 HOUR 5 (17:48-18:48): HOMEPAGE REDESIGN MOCKUP

### What We Do (I guide, you code):

**Step 1**: Redesign hero section (20 mins)
- Replace yellow tiles with modern hero
- Dark background + hero image
- Gold buttons
- Responsive layout

**Step 2**: Update components (15 mins)
- Use new color scheme throughout
- Update hover states
- Update text colors

**Step 3**: Test locally (10 mins)
```bash
npm run dev

# Check on http://localhost:5173
# Review all pages with new theme
```

**Step 4**: Commit (5 mins)
```bash
git add .
git commit -m "🎨 Design: Homepage hero redesign"
```

**Output**: New homepage design live locally

---

## 📝 HOUR 6 (18:48-19:48): DOCUMENTATION + FINAL CHECKS

### What You Do:

**Step 1**: Security verification (10 mins)
```bash
# Verify no credentials exposed
grep -r "CLOUDINARY_API" src/
grep -r "BuUgtbhAo2xfocmrZ" src/
grep -r "service_qr3zwqb" src/

# Should return: nothing (no results)
```

**Step 2**: Create .env.local (5 mins)
```bash
# Create .env.local with your new credentials
cat > .env.local << 'EOF'
VITE_HCAPTCHA_SITE_KEY=YOUR_SITE_KEY_HERE
HCAPTCHA_SECRET=YOUR_SECRET_KEY_HERE
VITE_FORMSPREE_FORM_ID=YOUR_FORM_ID_HERE
EOF

# NEVER commit this file!
```

**Step 3**: Photo workflow test (5 mins)
```bash
# Verify photos are organized
ls photos/
ls photos/landscape/

# Count total
find photos -type f | wc -l
```

**Step 4**: Document progress (10 mins)
- Create DAY1_COMPLETION.md
- List what was done
- List what's next for Saturday
- Note any issues

**Step 5**: Final git cleanup (10 mins)
```bash
# Check status
git status

# Commit everything
git add .
git commit -m "✅ Day 1: Security hardening + design system + photo org"

# Push to GitHub
git push origin main

# Should be clean!
```

**Step 6**: Create Saturday prep list (5 mins)
- List tasks for next session
- Note time estimates
- Note blockers

**Output**: Day 1 complete + ready for Saturday

---

## 📋 WHAT YOU NEED READY

**Before we start**:
- [ ] Terminal window open
- [ ] VS Code ready
- [ ] Browser for credential services
- [ ] Your iCloud photos location identified
- [ ] 6 hours uninterrupted time
- [ ] A note app to save credentials temporarily

---

## 🚀 LET'S GO!

**Current Step**: HOUR 1 - Security Rotation

**Your First Action**: 
1. Open 4 browser tabs:
   - https://cloudinary.com/console/settings/security
   - https://dashboard.emailjs.com/admin/account
   - https://formspree.io
   - https://dashboard.hcaptcha.com

2. Create accounts/rotate keys

3. Report back with the 4 sets of credentials

---

**Let me know when Hour 1 is complete!** ✅
