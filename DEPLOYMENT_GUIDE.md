# 🚀 Deployment Guide: Export ContentAI to Your Custom Domain

This guide will help you deploy your Next.js website to your custom domain using various hosting platforms.

---

## 📋 Prerequisites

Before deploying, you need:
- ✅ Your custom domain (e.g., `yourdomain.com`)
- ✅ Access to your domain registrar (GoDaddy, Namecheap, etc.)
- ✅ A hosting account (Vercel, Netlify, AWS, etc.)
- ✅ Git repository (GitHub, GitLab, Bitbucket)

---

## 🎯 Option 1: Deploy to Vercel (RECOMMENDED - Easiest)

Vercel is the creator of Next.js and offers the best integration.

### Step 1: Push Code to GitHub

```bash
cd /home/code/ai-social-agent
git init
git add .
git commit -m "Initial commit: ContentAI landing page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-social-agent.git
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** and choose **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub account
4. Click **"Import Project"**
5. Select your `ai-social-agent` repository
6. Click **"Import"**

### Step 3: Configure Project

- **Framework Preset**: Next.js (auto-detected)
- **Root Directory**: `./` (default)
- **Build Command**: `npm run build` (auto-detected)
- **Output Directory**: `.next` (auto-detected)
- **Environment Variables**: Leave empty (none needed)

Click **"Deploy"** and wait for deployment to complete.

### Step 4: Connect Custom Domain

1. In Vercel dashboard, go to your project
2. Click **"Settings"** → **"Domains"**
3. Click **"Add Domain"**
4. Enter your custom domain (e.g., `yourdomain.com`)
5. Choose one of these options:

#### Option A: Using Vercel Nameservers (Recommended)
- Copy the nameservers from Vercel
- Go to your domain registrar
- Update nameservers to Vercel's nameservers
- Wait 24-48 hours for DNS propagation

#### Option B: Using CNAME Record
- Add CNAME record in your domain registrar:
  - **Name**: `www`
  - **Value**: `cname.vercel-dns.com`
- Add A record for root domain:
  - **Name**: `@`
  - **Value**: `76.76.19.21`

### Step 5: Verify Domain

Once DNS propagates, your site will be live at:
- `https://yourdomain.com`
- `https://www.yourdomain.com`

---

## 🎯 Option 2: Deploy to Netlify

### Step 1: Push Code to GitHub (same as above)

### Step 2: Connect to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click **"Sign up"** and choose **"GitHub"**
3. Authorize Netlify
4. Click **"New site from Git"**
5. Select your repository
6. Click **"Deploy site"**

### Step 3: Configure Build Settings

- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Node version**: 18 or higher

### Step 4: Connect Custom Domain

1. In Netlify dashboard, go to **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter your domain
4. Update DNS records at your registrar:
   - Add CNAME: `www` → `your-site.netlify.app`
   - Add A record for root domain to Netlify's IP

---

## 🎯 Option 3: Deploy to AWS Amplify

### Step 1: Push Code to GitHub

### Step 2: Connect to AWS Amplify

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Click **"New app"** → **"Host web app"**
3. Select **"GitHub"** and authorize
4. Select your repository and branch
5. Click **"Next"**

### Step 3: Configure Build Settings

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

### Step 4: Connect Custom Domain

1. In Amplify console, go to **"Domain management"**
2. Click **"Add domain"**
3. Enter your custom domain
4. Update DNS records at your registrar

---

## 🎯 Option 4: Deploy to DigitalOcean App Platform

### Step 1: Push Code to GitHub

### Step 2: Create App on DigitalOcean

1. Go to [DigitalOcean App Platform](https://cloud.digitalocean.com/apps)
2. Click **"Create App"**
3. Select **"GitHub"** and authorize
4. Select your repository
5. Click **"Next"**

### Step 3: Configure App

- **Resource Type**: Web Service
- **Build Command**: `npm run build`
- **Run Command**: `npm run start`
- **HTTP Port**: `3000`

### Step 4: Connect Custom Domain

1. In App Platform, go to **"Settings"** → **"Domains"**
2. Click **"Add Domain"**
3. Enter your domain
4. Update DNS records at your registrar

---

## 🎯 Option 5: Deploy to Heroku

### Step 1: Install Heroku CLI

```bash
curl https://cli-assets.heroku.com/install.sh | sh
```

### Step 2: Create Heroku App

```bash
heroku login
heroku create your-app-name
```

### Step 3: Deploy

```bash
git push heroku main
```

### Step 4: Connect Custom Domain

```bash
heroku domains:add yourdomain.com
```

Update DNS records at your registrar with the provided CNAME.

---

## 🎯 Option 6: Self-Hosted on VPS (Advanced)

### Step 1: Prepare Build

```bash
cd /home/code/ai-social-agent
npm run build
```

### Step 2: Create Production Build Archive

```bash
tar -czf ai-social-agent.tar.gz .next/ public/ package.json package-lock.json
```

### Step 3: Upload to VPS

```bash
scp ai-social-agent.tar.gz user@your-vps-ip:/home/user/
```

### Step 4: Setup on VPS

```bash
ssh user@your-vps-ip
cd /home/user
tar -xzf ai-social-agent.tar.gz
npm install --production
npm run start
```

### Step 5: Setup Reverse Proxy (Nginx)

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Step 6: Setup SSL with Let's Encrypt

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Step 7: Update DNS

Point your domain's A record to your VPS IP address.

---

## 📊 Comparison Table

| Platform | Ease | Cost | Performance | Recommendation |
|----------|------|------|-------------|-----------------|
| **Vercel** | ⭐⭐⭐⭐⭐ | Free tier | Excellent | ✅ Best for Next.js |
| **Netlify** | ⭐⭐⭐⭐⭐ | Free tier | Excellent | ✅ Great alternative |
| **AWS Amplify** | ⭐⭐⭐⭐ | Pay-as-you-go | Excellent | Good for AWS users |
| **DigitalOcean** | ⭐⭐⭐⭐ | $5-12/month | Good | Good value |
| **Heroku** | ⭐⭐⭐⭐ | $7+/month | Good | Simple deployment |
| **Self-Hosted VPS** | ⭐⭐ | $5-20/month | Depends | Full control |

---

## 🔒 SSL/HTTPS Setup

All recommended platforms (Vercel, Netlify, AWS, DigitalOcean) provide **free SSL certificates** automatically.

For self-hosted, use Let's Encrypt (free).

---

## 🚀 Quick Start: Vercel (Recommended)

### 1. Create GitHub Repository
```bash
cd /home/code/ai-social-agent
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-social-agent.git
git push -u origin main
```

### 2. Deploy to Vercel
- Visit [vercel.com](https://vercel.com)
- Click "Import Project"
- Select your GitHub repository
- Click "Deploy"
- **Done!** Your site is live at `your-project.vercel.app`

### 3. Add Custom Domain
- In Vercel dashboard: Settings → Domains
- Add your custom domain
- Update DNS at your registrar
- **Done!** Your site is live at `yourdomain.com`

---

## 📝 Environment Variables (if needed)

If you add environment variables later, create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

Then add to your hosting platform's environment variables section.

---

## 🔍 Verify Deployment

After deployment, verify your site:

```bash
# Check if site is accessible
curl https://yourdomain.com

# Check SSL certificate
openssl s_client -connect yourdomain.com:443

# Check DNS
nslookup yourdomain.com
```

---

## 🆘 Troubleshooting

### Domain not resolving
- Wait 24-48 hours for DNS propagation
- Check DNS records are correct
- Use `nslookup yourdomain.com` to verify

### Site shows 404
- Ensure build command is correct
- Check that `.next` folder exists
- Verify `package.json` has correct scripts

### Slow performance
- Enable caching in your hosting platform
- Use CDN (most platforms include this)
- Optimize images (already done in this project)

### SSL certificate issues
- Most platforms auto-generate certificates
- Wait a few minutes after adding domain
- Check certificate status in platform dashboard

---

## 📞 Support

For platform-specific help:
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **AWS Amplify**: [docs.aws.amazon.com/amplify](https://docs.aws.amazon.com/amplify)
- **DigitalOcean**: [docs.digitalocean.com](https://docs.digitalocean.com)

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Hosting platform account created
- [ ] Repository connected to hosting platform
- [ ] Build settings configured
- [ ] Deployment successful
- [ ] Custom domain added
- [ ] DNS records updated
- [ ] SSL certificate active
- [ ] Site accessible at custom domain
- [ ] All pages loading correctly
- [ ] Animations working smoothly
- [ ] Dark theme displaying correctly

---

**Your website is now ready to be deployed to your custom domain!** 🎉
