# Deployment Guide - The Property Adviser

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)
### Option 2: Railway
### Option 3: Self-Hosted (VPS)

---

## Option 1: Vercel Deployment

### Prerequisites
- GitHub account
- Vercel account (free tier works)
- Database (Neon, Supabase, or Railway)

### Step-by-Step

#### 1. Set Up Database (Neon - Free)

1. Go to [neon.tech](https://neon.tech)
2. Sign up / Log in
3. Create new project: "propertyadviser"
4. Copy connection string (looks like `postgresql://...neon.tech...`)

#### 2. Push Code to GitHub

```bash
cd /Users/vamshishetty/Desktop/thepropertyadviser

# Initialize git
git init
git add .
git commit -m "Initial commit - The Property Adviser"

# Create GitHub repo and push
gh repo create thepropertyadviser --private --source=. --push
# OR manually create repo on github.com and:
git remote add origin https://github.com/YOUR_USERNAME/thepropertyadviser.git
git push -u origin main
```

#### 3. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: **Next.js**
   - Root Directory: `./`
   - Build Command: `pnpm build`
   - Output Directory: `.next`

5. **Environment Variables** (click "Environment Variables"):

```env
DATABASE_URL=postgresql://...your-neon-connection-string...

LLM_PROVIDER=openai
OPENAI_API_KEY=sk-...your-openai-key...

WHATSAPP_MOCK_MODE=true

NEXT_PUBLIC_SITE_URL=https://your-app.vercel.app
NODE_ENV=production
```

6. Click **Deploy**

#### 4. Set Up Database

After first deployment:

```bash
# Install Vercel CLI
npm install -g vercel

# Link to project
vercel link

# Run migrations
vercel env pull .env.production.local
pnpm db:push
pnpm db:seed
```

#### 5. Done!

Your site is live at `https://your-app.vercel.app`

---

## Option 2: Railway Deployment

Railway provides both hosting AND database in one place.

### Step 1: Create Railway Project

1. Go to [railway.app](https://railway.app)
2. Sign up / Log in
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Connect your GitHub repo

### Step 2: Add PostgreSQL

1. In your Railway project, click "New"
2. Select "Database" → "PostgreSQL"
3. Railway automatically provisions database
4. Copy `DATABASE_URL` from "Variables" tab

### Step 3: Configure Environment

Add these variables in Railway dashboard:

```env
DATABASE_URL=${{Postgres.DATABASE_URL}}  # Auto-linked

LLM_PROVIDER=openai
OPENAI_API_KEY=sk-...

WHATSAPP_MOCK_MODE=true

NEXT_PUBLIC_SITE_URL=${{RAILWAY_PUBLIC_DOMAIN}}
NODE_ENV=production
```

### Step 4: Deploy

Railway auto-deploys on every git push!

### Step 5: Seed Database

```bash
# Using Railway CLI
railway login
railway link
railway run pnpm db:push
railway run pnpm db:seed
```

---

## Option 3: Self-Hosted (VPS)

For full control - deploy on DigitalOcean, AWS, Linode, etc.

### Prerequisites
- Ubuntu 22.04 VPS (minimum 2GB RAM)
- Domain name (optional but recommended)
- PostgreSQL database

### Step 1: Set Up Server

```bash
# SSH into your VPS
ssh root@your-server-ip

# Update system
apt update && apt upgrade -y

# Install Node.js 24.x
curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
apt install -y nodejs

# Install pnpm
npm install -g pnpm

# Install PostgreSQL
apt install -y postgresql postgresql-contrib

# Create database
sudo -u postgres psql
CREATE DATABASE propertyadviser;
CREATE USER propertyadviser WITH PASSWORD 'secure_password_here';
GRANT ALL PRIVILEGES ON DATABASE propertyadviser TO propertyadviser;
\q

# Install PM2 for process management
npm install -g pm2

# Install Nginx
apt install -y nginx

# Install Certbot (for SSL)
apt install -y certbot python3-certbot-nginx
```

### Step 2: Clone and Build

```bash
# Create app user
adduser --disabled-password --gecos "" propertyadviser
su - propertyadviser

# Clone repo
git clone https://github.com/YOUR_USERNAME/thepropertyadviser.git
cd thepropertyadviser

# Install dependencies
pnpm install

# Create .env.local
nano .env.local
```

Paste:
```env
DATABASE_URL="postgresql://propertyadviser:secure_password_here@localhost:5432/propertyadviser"
LLM_PROVIDER="openai"
OPENAI_API_KEY="sk-..."
WHATSAPP_MOCK_MODE="true"
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
NODE_ENV="production"
```

```bash
# Build
pnpm db:generate
pnpm db:push
pnpm db:seed
pnpm build

# Start with PM2
pm2 start pnpm --name "propertyadviser" -- start
pm2 save
pm2 startup  # Follow instructions
```

### Step 3: Configure Nginx

```bash
# As root
exit
nano /etc/nginx/sites-available/propertyadviser
```

Paste:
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
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
ln -s /etc/nginx/sites-available/propertyadviser /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx

# Get SSL certificate
certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Step 4: Done!

Your site is live at `https://yourdomain.com`

---

## 🔄 Continuous Deployment

### Vercel
Automatically deploys on every push to `main` branch.

### Railway
Automatically deploys on every push.

### Self-Hosted with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to VPS
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.VPS_HOST }}
          username: propertyadviser
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd ~/thepropertyadviser
            git pull
            pnpm install
            pnpm build
            pm2 restart propertyadviser
```

---

## 🔐 Security Checklist

Before going live:

- [ ] Change admin password from default
- [ ] Use strong `DATABASE_URL` password
- [ ] Keep `.env.local` and `.env.production.local` out of git
- [ ] Enable Vercel/Railway password protection during development
- [ ] Set up rate limiting in production
- [ ] Enable HTTPS (automatic with Vercel/Railway/Certbot)
- [ ] Set up database backups
- [ ] Configure webhook signature verification for WhatsApp
- [ ] Review and update CORS settings if needed

---

## 📊 Monitoring

### Vercel
- Built-in analytics
- Error tracking in dashboard
- Logs in real-time

### Self-Hosted

```bash
# View logs
pm2 logs propertyadviser

# Monitor
pm2 monit

# CPU/Memory usage
pm2 status
```

### Database Monitoring

```bash
# Neon: Built-in dashboard
# Self-hosted: Use pgAdmin or psql

# Check database size
psql propertyadviser
\l+
SELECT pg_size_pretty(pg_database_size('propertyadviser'));
```

---

## 🔄 Database Migrations

When updating schema:

```bash
# Development
pnpm db:push

# Production (Vercel/Railway)
vercel env pull
pnpm db:push

# Or create migration
npx prisma migrate dev --name describe_changes
# Then push migration to production:
npx prisma migrate deploy
```

---

## 🚨 Rollback

### Vercel
1. Go to dashboard → Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"

### Railway
1. Go to dashboard → Deployments
2. Click on previous deployment
3. Click "Redeploy"

### Self-Hosted

```bash
git log --oneline
git reset --hard <commit-hash>
pnpm install
pnpm build
pm2 restart propertyadviser
```

---

## 📈 Performance Tips

1. **Enable caching** (Vercel does this automatically)
2. **Use CDN** for images (Vercel Edge Network or Cloudflare)
3. **Database connection pooling** (Prisma handles this)
4. **Monitor slow queries** in Neon/Railway dashboards
5. **Add database indexes** if queries slow down
6. **Use Redis** for rate limiting in production (optional)

---

## 🆘 Troubleshooting

### Build fails on Vercel

```bash
# Check build logs
# Common issues:
# - Missing DATABASE_URL
# - Prisma client not generated

# Solution: Add to vercel.json
{
  "buildCommand": "pnpm db:generate && pnpm build"
}
```

### Database connection errors

```bash
# Check connection string format
# Prisma expects: postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public

# For Neon, add ?sslmode=require
DATABASE_URL="postgresql://...?sslmode=require"
```

### Site is slow

1. Check database query performance
2. Add database indexes
3. Enable Vercel Analytics to identify bottlenecks
4. Use `pnpm build --profile` to analyze build

---

Your site is now deployed and live! 🎉
