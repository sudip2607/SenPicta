# 🔐 SECURITY CHECKLIST - PHASE 1 COMPLETION

## ✅ STEP 1: ROTATE CREDENTIALS (Action Required - 15 mins)

### Cloudinary
- [ ] Go to: https://cloudinary.com/console/settings/security
- [ ] Login to your account
- [ ] Find "API Key" section
- [ ] Click "Regenerate"
- [ ] Copy NEW API Key
- [ ] Save it somewhere safe (you won't need it in code anymore)
- **Status**: ___ (Pending/Complete)
- **New Key**: __________________ (do NOT commit this!)

### EmailJS
- [ ] Go to: https://dashboard.emailjs.com/admin/account
- [ ] Login to your account
- [ ] Find "API Keys" section
- [ ] Delete or invalidate old keys
- [ ] Create New API Key
- [ ] Copy new Public Key
- **Status**: ___ (Pending/Complete)
- **New Public Key**: __________________ (do NOT use in code!)

### Create Formspree Account (New Email Service)
- [ ] Go to: https://formspree.io
- [ ] Create FREE account
- [ ] Verify email
- [ ] Add domain (optional, default works)
- [ ] Create new form for contact submissions
- [ ] Copy Form ID (looks like: `YOUR_FORM_ID`)
- **Status**: ___ (Pending/Complete)
- **Formspree Form ID**: __________________

### Setup hCaptcha (Spam Protection)
- [ ] Go to: https://dashboard.hcaptcha.com
- [ ] Create FREE account
- [ ] Create new site
- [ ] Copy "Site Key"
- [ ] Copy "Secret Key"
- **Status**: ___ (Pending/Complete)
- **hCaptcha Site Key**: __________________
- **hCaptcha Secret Key**: __________________

---

## ✅ STEP 2: CREATE .env.local FILE (Local Only, Never Commit)

Once you have credentials above, create this file:

**File**: `.env.local`
```
# hCaptcha (Spam Protection)
VITE_HCAPTCHA_SITE_KEY=YOUR_SITE_KEY_HERE

# Backend secrets (never exposed in frontend)
HCAPTCHA_SECRET=YOUR_SECRET_KEY_HERE

# Optional: Formspree Form ID (can be in code, not secret)
VITE_FORMSPREE_FORM_ID=YOUR_FORM_ID_HERE
```

**Important**: 
- Create this file in project root
- NEVER commit it to git
- .gitignore already has `.env.local` listed

---

## ✅ STEP 3: VERIFY .gitignore

Run this command:
```bash
cat .gitignore | grep -E "\.env|\.local"
```

Should output:
```
.env
.env.local
.env.*.local
```

- [ ] Verified ✅

---

## ✅ STEP 4: REMOVE OLD CREDENTIALS FROM CODE

Files to update:
- [ ] `src/Pages/Contact.jsx` - Remove EmailJS completely
- [ ] `.env` - Delete or leave empty
- [ ] Check for any hardcoded keys in code

---

## ✅ STEP 5: CLEAN GIT HISTORY

This removes exposed credentials from git history:

```bash
# 1. Update .gitignore first (already done)
git add .gitignore
git commit -m "Security: Update .gitignore to protect credentials"

# 2. Remove .env from git history
git filter-branch --force --index-filter \
  'git rm --cached --ignore-unmatch .env' \
  --prune-empty --tag-name-filter cat -- --all

# 3. Force push (careful! only do this on main if no one else uses it)
git push origin --force --all
```

- [ ] Git history cleaned

---

## ✅ STEP 6: SECURITY VERIFICATION

Run these commands to verify no credentials remain:

```bash
# Check for exposed API keys in code
grep -r "CLOUDINARY_API_KEY" src/
grep -r "emailjs-com" src/
grep -r "BuUgtbhAo2xfocmrZ" src/
grep -r "service_qr3zwqb" src/

# Should all return: (no results)

# Verify .env is in .gitignore
cat .gitignore | grep "\.env"
# Should output: .env

# Check git history is clean
git log --all --oneline | head -20
```

- [ ] No exposed credentials found in code
- [ ] No exposed credentials found in git history
- [ ] .env properly ignored

---

## ✅ STEP 7: CREATE LOCAL BACKUP

Before making any changes:

```bash
# Create backup branch
git checkout -b backup-before-security-cleanup
git push origin backup-before-security-cleanup

# Return to main
git checkout main
```

- [ ] Backup branch created

---

## 📋 CREDENTIALS CHECKLIST

| Service | Status | Notes |
|---------|--------|-------|
| Cloudinary | 🔄 Rotating | Need new API key |
| EmailJS | 🔄 Rotating | Will remove from code |
| Formspree | 🆕 New Setup | For email submissions |
| hCaptcha | 🆕 New Setup | For spam protection |

---

## ✅ FINAL VERIFICATION

Once all steps complete:

```bash
# 1. No secrets in code
grep -r "CLOUDINARY_API" src/ && echo "❌ FOUND!" || echo "✅ CLEAN"
grep -r "template_" src/ && echo "❌ FOUND!" || echo "✅ CLEAN"

# 2. .env.local created with new keys
ls -la .env.local && echo "✅ EXISTS" || echo "❌ MISSING"

# 3. .gitignore protects .env
grep "\.env" .gitignore && echo "✅ PROTECTED" || echo "❌ NOT PROTECTED"

# 4. No recent commits with secrets
git log --all -20 --oneline
```

---

## 🎯 SUCCESS CRITERIA

✅ All exposed credentials rotated  
✅ New credentials in .env.local only  
✅ No secrets in source code  
✅ No secrets in git history  
✅ .gitignore properly configured  
✅ Backup branch created  

**Once all steps complete, you're SECURE! ✨**
