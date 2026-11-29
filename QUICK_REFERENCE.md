# 📋 Quick Reference Guide - Keep This Handy!

## 🖥️ RUNNING THE PROJECT

### Start Dev Server (Already Running!)
```bash
npm run dev
# Opens at: http://localhost:5173
```

### Stop Dev Server
```bash
# In Terminal: Ctrl+C
```

### Restart Dev Server
```bash
# Stop with Ctrl+C
# Then run:
npm run dev
```

---

## 📂 KEY FOLDERS & FILES

| Path | Purpose |
|------|---------|
| `src/Pages/Home.jsx` | Home page (hero section) |
| `src/Pages/Portfolio.jsx` | Photo gallery grid |
| `src/Pages/Contact.jsx` | Contact form |
| `src/assets/photos/` | Photo folders (symlinks) |
| `src/styles/` | CSS & styling |
| `.env.local` | Credentials (NEVER commit) |
| `package.json` | Dependencies list |

---

## 🎨 DESIGN TOKENS

Your colors are stored in `src/styles/design-tokens.css`:

```css
--primary-dark: #1f1f1f;      /* Dark backgrounds */
--text-light: #f0f0f0;        /* Light text */
--accent-bronze: #8b6f47;     /* Bronze highlights */
--accent-gold: #d4af37;       /* Gold accents */
--secondary-dark: #2a2a2a;    /* Slightly lighter */
```

Use in your code:
```jsx
<div style={{ backgroundColor: 'var(--primary-dark)' }}>
  <p style={{ color: 'var(--text-light)' }}>Hello</p>
</div>
```

---

## 🔐 ENVIRONMENT VARIABLES

**What's already set up in `.env.local`:**

```env
# Cloudinary (Images)
VITE_CLOUDINARY_CLOUD_NAME=djho83sm7
VITE_CLOUDINARY_API_KEY=WOKxFeVGyeFx4wfUe5xaQveLPrM

# EmailJS (Email form)
VITE_EMAILJS_PUBLIC_KEY=lDv8XCh7eHdPd48t8
VITE_EMAILJS_SERVICE_ID=service_qr3zwqb
VITE_EMAILJS_TEMPLATE_ID=template_0ou2fp6

# Formspree (Backup email)
VITE_FORMSPREE_FORM_ID=myewaryw

# hCaptcha (Spam protection)
VITE_HCAPTCHA_SITE_KEY=7038b8b2-ad82-43ac-b780-6ee0ceeeb244
HCAPTCHA_SECRET=REDACTED
```

**Rules:**
- ✅ Use `.env.local` during development
- ✅ It's already in `.gitignore` (won't commit)
- ❌ Never share these keys
- ❌ Never upload `.env.local` to GitHub

---

## 📸 YOUR PHOTOS

**Location:** `/Users/sudipsen/Library/Mobile Documents/com~apple~CloudDocs/Macbook Pictures/`

**Folders:**
- `2024/` - Your 2024 photos
- `2025/` - Your 2025 photos
- `Landscape/` - Landscape photos
- `Macro/` - Macro/closeup photos
- `Portrait/` - Portrait photos
- And more...

**Website sees them via symlinks:**
```
src/assets/photos/landscape → iCloud folder
src/assets/photos/macro → iCloud folder
src/assets/photos/portrait → iCloud folder
```

**To add new photos:**
1. Open Finder
2. Navigate to iCloud folder above
3. Drag photos into appropriate folder
4. Refresh browser (Cmd+R)
5. Done! No logins, no rebuilds needed

---

## 🔄 TYPICAL WORKFLOW

```
1. Open Terminal
   npm run dev
   
2. Open Browser
   http://localhost:5173
   
3. Open VS Code
   Make edits to Home.jsx, Portfolio.jsx, etc.
   
4. Browser Auto-Refreshes
   See changes instantly!
   
5. When done with feature:
   git add .
   git commit -m "Add feature description"
   git push origin main
   
6. Vercel Auto-Deploys
   Website updates live!
```

---

## 🐛 TROUBLESHOOTING

### Website won't load
```bash
# Check if dev server crashed
ps aux | grep node
# Should see "npm run dev" or "vite" running

# If not, restart:
npm run dev
```

### Changes not showing
```bash
# Hard refresh browser
Cmd+Shift+R (Mac)
Cmd+Ctrl+R (Windows)

# Or clear cache in DevTools (F12)
```

### Photos not loading
```bash
# Check symlinks exist
ls -la src/assets/photos/

# Should show folders pointing to iCloud
# If not, tell me - I'll recreate them
```

### Form not sending emails
```bash
# Open DevTools (F12)
# Go to Console tab
# Look for red error messages

# Common fixes:
# 1. Check .env.local has all keys
# 2. Restart dev server
# 3. Clear browser cache
# 4. Try different browser
```

### "npm run build" fails
```bash
# Check for syntax errors
npm run build

# Look at error message carefully
# Usually shows file + line number

# Fix the error and retry
npm run build
```

---

## 🚀 DEPLOYMENT TO VERCEL

When ready to go live:

```bash
# 1. Make sure everything works locally
npm run dev
# Test all pages + forms

# 2. Build for production
npm run build
# Should complete without errors
# Creates: dist/ folder

# 3. Commit changes
git add .
git commit -m "Ready for Phase 2 deployment"

# 4. Push to GitHub
git push origin main

# 5. Go to https://vercel.com
# Your site auto-deploys!
# Takes 2-3 minutes

# 6. Website is LIVE!
# Share the URL with anyone
```

---

## 📱 TESTING MOBILE

**In browser DevTools (F12):**

```
1. Press F12
2. Click mobile icon (top left)
3. Select device (iPhone 12, iPad, etc.)
4. Test all interactions:
   - Tap navigation
   - Scroll photos
   - Fill form
   - Tap submit
```

**Devices to test:**
- iPhone 12
- iPhone 14 Pro
- iPad
- Android Phone

---

## 📊 GIT COMMANDS YOU'LL USE

```bash
# See what changed
git status

# Stage all changes
git add .

# Commit with message
git commit -m "What you changed"

# Push to GitHub
git push origin main

# See commit history
git log --oneline | head -10

# Undo last commit (if needed)
git reset HEAD~1
```

---

## 🎯 FILES YOU'LL EDIT TODAY

1. **Home.jsx** - Hero section + animations
2. **Portfolio.jsx** - Photo grid styling
3. **Contact.jsx** - Form styling
4. **App.css** - Global styles
5. **design-tokens.css** - Colors (optional)

---

## 📞 GETTING HELP

**If something breaks:**
1. Check terminal for error messages
2. Open DevTools (F12) → Console
3. Look for red errors
4. Tell me exactly what it says
5. Include screenshots if helpful

**Common questions:**
- "Should I edit package.json?" → Usually no, ask first
- "Can I delete node_modules?" → No, it will break things
- "Where do I add new components?" → `src/Components/`
- "How do I use photos in code?" → See src/Pages/Portfolio.jsx

---

## ✨ QUICK TIPS

- 💾 Auto-save in VS Code: Enable in settings
- ⚡ Hot reload: Changes show in browser instantly
- 🔍 Inspect element: Right-click → Inspect (or Cmd+Opt+I)
- 🎨 Use browser DevTools color picker for exact hex colors
- 📸 Take screenshots of errors for reference
- 🚀 Test on multiple browsers before deploying

---

## 📋 BEFORE YOU DEPLOY

**Checklist:**
- [ ] All pages load without errors
- [ ] Photos display correctly
- [ ] Contact form sends emails
- [ ] hCaptcha checkbox works
- [ ] Mobile view looks good
- [ ] No red console errors
- [ ] No broken links
- [ ] npm run build succeeds

---

**Version:** Phase 2 - Session Start  
**Last Updated:** Nov 29, 2024  
**Status:** Ready to Launch! 🚀
