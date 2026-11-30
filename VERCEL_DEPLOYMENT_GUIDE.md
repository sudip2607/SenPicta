# 🚀 VERCEL DEPLOYMENT GUIDE - Launch Your Website

## Contact details by visitor country

The `/api/visitor-region` function uses Vercel's IP country header to select
Kolkata and the India phone number for visitors in India, and New Jersey and
the US number for other visitors. If the country cannot be determined, the US
details are shown. IP location is approximate and can be affected by VPNs.
The response is not cached. Contact details are configured in
`src/contexts/contact.js`; the form's notification recipient is configured
separately in Formspree.

## Contact form spam protection

The default `CAPTCHA_VERIFIER=server` mode verifies hCaptcha in the API, but
does not protect the Formspree endpoint from direct submissions. To protect
that endpoint, configure the same hCaptcha account secret in the Formspree
form's CAPTCHA settings and enable hCaptcha there. Verify that direct
submissions without a token are rejected. Then set `CAPTCHA_VERIFIER` to
`formspree` in Vercel and redeploy. The form may temporarily reject messages
between enabling Formspree CAPTCHA and completing that redeployment.

In Formspree mode the API forwards the unspent token for Formspree to verify.
Keep CAPTCHA enabled in Formspree; otherwise direct submissions can bypass it
and the API cannot guarantee verification. Test a real submission and confirm
delivery after changing either setting. Never expose the hCaptcha secret in
frontend variables or commit it to Git.

## Search discovery

The site provides `robots.txt` and `sitemap.xml` for search engines. Update
`public/sitemap.xml` when public page routes change, and update the sitemap URL
in `public/robots.txt` if the canonical domain changes. Search engines decide
when to crawl and index pages.

**Status:** Ready for deployment  
**Timeline:** 15-30 minutes to go live  
**Difficulty:** Very easy - mostly automated!

---

## 🎯 What is Vercel?

Vercel is a **hosting platform** that:
- Takes your code from GitHub
- Automatically builds and deploys it
- Makes it accessible worldwide
- Updates instantly when you push changes
- **Free for small projects** (which is you!)

---

## 📋 DEPLOYMENT CHECKLIST

### Before You Deploy
```
PRE-DEPLOYMENT (Do this now):
  [ ] Code is in git
  [ ] All changes committed
  [ ] .env.local NOT committed (verify with: git status)
  [ ] npm run build works locally
  [ ] Website looks good locally
  [ ] All integrations tested locally
```

### During Deployment
```
DEPLOYMENT (Follow these steps):
  [ ] Connect Vercel to GitHub
  [ ] Import SenPicta repository
  [ ] Add environment variables
  [ ] Deploy
  [ ] Wait ~2 minutes for build
  [ ] Website goes live!
```

### After Deployment
```
POST-DEPLOYMENT (Verify everything):
  [ ] Website loads at Vercel URL
  [ ] All pages accessible
  [ ] Photos display
  [ ] Forms work
  [ ] Emails send
  [ ] Mobile looks good
```

---

## 🔧 STEP-BY-STEP DEPLOYMENT

### Step 1: Verify Your Code is Ready

```bash
# 1. Check git status (should be clean)
cd /Users/sudipsen/Documents/Visual\ Studio_All\ Work/SenPicta/SenPicta
git status

# Should show:
# On branch main
# nothing to commit, working tree clean

# 2. Verify .env.local NOT in git
git ls-files | grep env.local
# Should show nothing (or only .env.local.template)

# 3. Test production build locally
npm run build

# Should complete without errors
# Creates: dist/ folder with optimized code
```

### Step 2: Create Vercel Account (if needed)

```
1. Go to: https://vercel.com
2. Sign up with GitHub (easiest!)
3. Authorize Vercel access to your repos
4. Done! Ready to import project
```

### Step 3: Import Project to Vercel

```
1. Visit: https://vercel.com/dashboard
2. Click: "New Project"
3. Click: "Import Git Repository"
4. Find: "sudip2607/SenPicta"
5. Click: "Import"
6. Click: "Continue"
```

### Step 4: Configure Project

```
On Vercel Project Settings:

Framework:        Vite (should auto-detect)
Build Command:    npm run build
Output Directory: dist
Install Command:  npm install

These should be pre-filled. ✅
Just verify they match above.
```

### Step 5: Add Environment Variables ⭐ IMPORTANT

```
In Vercel Project Settings → Environment Variables

Add these variables (copy from your .env.local):

VITE_CLOUDINARY_CLOUD_NAME = senpicta
VITE_CLOUDINARY_API_KEY = [paste from .env.local]

VITE_EMAILJS_PUBLIC_KEY = [paste from .env.local]
VITE_EMAILJS_PRIVATE_KEY = [paste from .env.local]
VITE_EMAILJS_SERVICE_ID = service_[...]
VITE_EMAILJS_TEMPLATE_ID = template_[...]

VITE_HCAPTCHA_SITE_KEY = [paste from .env.local]
HCAPTCHA_SECRET = [paste from .env.local]

VITE_FORMSPREE_ID = myewaryw

After adding each variable:
  - Value is hidden with ••••••••
  - Click "Save"
  - Confirm you see ✅
```

### Step 6: Deploy!

```
In Vercel Project → Deployments

Click: "Deploy"

Watch the magic happen:
  ⏳ Installing dependencies...
  ⏳ Running build...
  ⏳ Generating images...
  ⏳ Deploying to edge network...
  ✅ Deployment complete!

Expected time: 2-5 minutes
```

### Step 7: Get Your Live URL

```
Vercel shows: https://senpicta-prod.vercel.app

(Or whatever unique name it generates)

Copy this URL! This is your website now!
```

---

## 🌐 YOUR DEPLOYED WEBSITE

### Accessing Your Website

```
Production URL:  https://senpicta-[random].vercel.app

You can now:
  ✅ Share link with anyone
  ✅ View on any device
  ✅ Post on social media
  ✅ Share in emails
  ✅ It's LIVE! 🎉
```

### Custom Domain (Optional)

```
If you have a custom domain:
  1. Vercel Dashboard → Settings → Domains
  2. Add custom domain
  3. Update DNS settings at registrar
  4. Wait 5-30 minutes for DNS propagation
  5. Website accessible at your domain!

For later: We can add this after launch
```

---

## 🔄 HOW UPDATES WORK

### After Deployment: Making Changes

```
Making a change is now SUPER easy:

1. Edit file in VS Code
   src/Pages/Home.jsx

2. Test locally
   npm run dev
   → http://localhost:5173

3. Commit to git
   git add .
   git commit -m "Update home page"

4. Push to GitHub
   git push origin main

5. Vercel auto-deploys
   ⏳ Automatic build starts
   ⏳ 2-3 minutes later...
   ✅ Your website updated!

6. No manual deployment needed!
   Website updates automatically every time you push!
```

### Adding Photos: Even Easier!

```
Your new photo workflow:

1. Drag photo to Mac folder
   ~/Macbook Pictures/2024/newphoto.jpg

2. Refresh your website
   Cmd+R on http://senpicta-[random].vercel.app

3. Photo appears! ✨

For LOCAL (development):
  - Symlinks work, photos appear on refresh
  
For PRODUCTION (Vercel):
  - Photos will come from Cloudinary
  - (Different setup, we'll handle in Phase 2)
```

---

## 📊 UNDERSTANDING VERCEL BUILDS

### What Happens During Deployment

```
Step 1: Code Analysis
  → Vercel reads your code
  → Detects it's a Vite + React project
  
Step 2: Dependency Installation
  → npm install runs
  → All packages downloaded
  → ~1 minute
  
Step 3: Environment Setup
  → Environment variables configured
  → Build configuration applied
  
Step 4: Build Optimization
  → Vite builds your project
  → Creates optimized output
  → Minifies code
  → Optimizes assets
  → ~1 minute
  
Step 5: Edge Deployment
  → Code deployed globally
  → Copies to Vercel edge servers
  → Accessible worldwide instantly
  
Step 6: DNS Propagation
  → Your Vercel URL is active
  → Anyone can access it now
```

### Build Logs

```
If you want to see what's happening:
  Vercel Dashboard → Deployments → [Your Deployment]
  
Shows:
  ✅ Building...
  ✅ Generating assets...
  ✅ Creating functions...
  ✅ Build complete
  
If something fails:
  → Red error message shown
  → Fix the issue locally
  → Push corrected code
  → Vercel redeploys automatically
```

---

## 🆘 TROUBLESHOOTING DEPLOYMENT

### "Build Failed"
```
1. Check Vercel logs for error message
2. Reproduce locally: npm run build
3. Fix the issue in code
4. Test locally: npm run dev
5. Commit and push
6. Vercel automatically retries!
```

### "Photos Not Loading in Production"
```
Local: Uses symlinks (works)
Production: Should use Cloudinary

If not working:
  1. Check VITE_CLOUDINARY_* variables in Vercel
  2. Verify values match .env.local
  3. Check Cloudinary account active
  4. Redeploy with new variables
```

### "Contact Form Not Working"
```
1. Check environment variables in Vercel:
   - VITE_EMAILJS_PUBLIC_KEY ✓
   - VITE_EMAILJS_PRIVATE_KEY ✓
   - HCAPTCHA_SECRET ✓

2. Test on production website
   - Fill form
   - Check if error shown
   
3. Check Vercel function logs
   - Function logs show any errors
```

### "Deployment Stuck"
```
1. Wait 10+ minutes (sometimes slower)
2. If still stuck: Cancel and redeploy
   - Vercel Dashboard → Deployments
   - Current deployment → Cancel
   - Click "Redeploy"
   
3. Usually fixes the issue!
```

---

## 🎯 AFTER YOU'RE LIVE

### Tell Everyone!

```
Your website is now live! Share it:

Social Media:
  "🎉 My new photography portfolio is live! 
   Check out my work: [your-vercel-url]"

Email Signature:
  "Portfolio: [your-vercel-url]"

Business Cards:
  Add the URL to your cards

LinkedIn:
  Add to profile

Anywhere you want!
```

### Monitor Performance

```
Vercel Analytics (optional):
  → Dashboard → Analytics tab
  → See visitor stats
  → Track performance
  → Identify slow pages
  
Helpful to:
  - See traffic trends
  - Optimize slow pages
  - Understand user behavior
```

### Manage Your Domain

```
Current setup:
  - Vercel auto-generated domain
  - Works perfectly fine
  
Upgrade later:
  - Buy custom domain
  - Connect to Vercel
  - Your own branded URL
  - Easy 5-minute setup
```

---

## 🔄 TYPICAL WORKFLOW AFTER LAUNCH

### Day 1-7: Testing & Tweaks
```
Daily:
  → Push code changes
  → Vercel auto-deploys
  → Test on live site
  → Get feedback
  
Quick iterations:
  → Change design
  → Push to GitHub
  → Live update (2 min)
  → No manual deployment!
```

### Week 2+: Maintenance
```
Whenever you want updates:
  → Edit code locally
  → Push to GitHub
  → Live automatically!
  
Adding photos:
  → Drag to Mac folder
  → Refresh website
  → Done! ✨
```

---

## 📋 DEPLOYMENT SUMMARY

### Process
```
Your Code (GitHub)
     ↓
Vercel Webhook Triggered
     ↓
Auto Build Starts
     ↓
Install Dependencies
     ↓
Run Build Command
     ↓
Optimize Assets
     ↓
Deploy to Edge
     ↓
✅ Website Live!
```

### Time from Push to Live
```
git push → 2-3 minutes → Live globally
```

### Cost
```
Free tier: $0/month
  - 100% free
  - Unlimited bandwidth
  - Unlimited deployments
  - Perfect for small projects!
  
Pro tier (optional): $20/month
  - For when you scale massively
  - Not needed for you right now
```

---

## ✅ DEPLOYMENT READINESS

### Code Quality
```
[ ] No console errors
[ ] All imports working
[ ] No unused code
[ ] Properly formatted
[ ] Ready for production
```

### Security
```
[ ] .env.local NOT in git
[ ] No secrets hardcoded
[ ] API keys in Vercel
[ ] CORS configured
[ ] HTTPS enabled (automatic)
```

### Performance
```
[ ] Build time < 5 min
[ ] Bundle size < 500KB
[ ] Images optimized
[ ] No broken links
```

---

## 🚀 YOU'RE READY!

Everything is configured and tested.

**Next Step:** Follow the deployment checklist above and get your website LIVE! 🎉

---

*Deployment Guide: Complete Vercel Setup*  
*Status: Ready for production*  
*Timeline: 15-30 minutes to go live*
