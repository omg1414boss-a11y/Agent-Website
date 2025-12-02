# ⚡ Quick Deploy to Custom Domain (5 Minutes)

## 🚀 Fastest Way: Vercel

### Step 1: Create GitHub Account (if you don't have one)
- Go to [github.com](https://github.com)
- Sign up for free

### Step 2: Push Your Code to GitHub

```bash
cd /home/code/ai-social-agent

# Initialize git
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"

# Create repository
git init
git add .
git commit -m "ContentAI landing page"
git branch -M main

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/ai-social-agent.git
git push -u origin main
```

### Step 3: Deploy to Vercel (2 minutes)

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** → **"Continue with GitHub"**
3. Authorize Vercel
4. Click **"Import Project"**
5. Select your `ai-social-agent` repository
6. Click **"Deploy"**
7. ✅ **Done!** Your site is live at `your-project.vercel.app`

### Step 4: Add Your Custom Domain (2 minutes)

1. In Vercel dashboard, click your project
2. Go to **"Settings"** → **"Domains"**
3. Click **"Add Domain"**
4. Enter your domain (e.g., `yourdomain.com`)
5. Choose **"Nameservers"** option
6. Copy the nameservers from Vercel
7. Go to your domain registrar (GoDaddy, Namecheap, etc.)
8. Update nameservers to Vercel's nameservers
9. Wait 24-48 hours for DNS to propagate
10. ✅ **Done!** Your site is live at `yourdomain.com`

---

## 📋 What You Need

- ✅ GitHub account (free)
- ✅ Vercel account (free)
- ✅ Your custom domain (purchased from GoDaddy, Namecheap, etc.)
- ✅ Access to your domain registrar

---

## 🎯 Alternative: Netlify (Also Easy)

1. Go to [netlify.com](https://netlify.com)
2. Click **"Sign up"** → **"GitHub"**
3. Authorize Netlify
4. Click **"New site from Git"**
5. Select your repository
6. Click **"Deploy site"**
7. Go to **"Domain settings"** → **"Add custom domain"**
8. Update DNS at your registrar

---

## 🔗 DNS Update Instructions by Registrar

### GoDaddy
1. Log in to GoDaddy
2. Go to **"My Products"** → **"Domains"**
3. Click your domain
4. Go to **"DNS"** tab
5. Update nameservers to Vercel's nameservers

### Namecheap
1. Log in to Namecheap
2. Go to **"Domain List"**
3. Click **"Manage"** next to your domain
4. Go to **"Nameservers"** tab
5. Select **"Custom DNS"**
6. Enter Vercel's nameservers

### GoDaddy (CNAME Method)
1. Go to DNS settings
2. Add CNAME record:
   - **Name**: `www`
   - **Value**: `cname.vercel-dns.com`
3. Add A record:
   - **Name**: `@`
   - **Value**: `76.76.19.21`

---

## ✅ Verify Your Deployment

After DNS propagates (24-48 hours):

```bash
# Check if domain resolves
nslookup yourdomain.com

# Check if site is accessible
curl https://yourdomain.com

# Check SSL certificate
openssl s_client -connect yourdomain.com:443
```

---

## 🆘 Troubleshooting

### "Domain not found" error
- Wait 24-48 hours for DNS propagation
- Check DNS records are correct
- Try clearing browser cache

### "SSL certificate error"
- Wait a few minutes after adding domain
- Vercel auto-generates certificates
- Check certificate status in Vercel dashboard

### "Site shows 404"
- Ensure build was successful in Vercel
- Check that `.next` folder exists
- Verify `package.json` has correct scripts

---

## 📞 Need Help?

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **GitHub Docs**: [docs.github.com](https://docs.github.com)
- **DNS Help**: Contact your domain registrar

---

## 🎉 You're Done!

Your ContentAI landing page is now live on your custom domain with:
- ✅ Free SSL/HTTPS
- ✅ Global CDN
- ✅ Auto-scaling
- ✅ Automatic deployments on every push to GitHub

**Total time: ~5 minutes (+ 24-48 hours for DNS propagation)**
