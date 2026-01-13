# Cloudflare Pages Deployment Guide

## ✅ Build Berhasil!
Folder `out/` sudah berisi static files siap deploy.

---

## Langkah Deploy via GitHub

### 1️⃣ Push ke GitHub

```bash
cd frontend
git init
git add .
git commit -m "Initial commit - Astheron Landing Page"
git branch -M main
git remote add origin https://github.com/USERNAME/astheron-landing.git
git push -u origin main
```

### 2️⃣ Connect Cloudflare Pages

1. Buka [dash.cloudflare.com](https://dash.cloudflare.com)
2. Klik **Workers & Pages** → **Create**
3. Pilih tab **Pages** → **Connect to Git**
4. Authorize GitHub & pilih repository
5. Configure build:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
6. Klik **Save and Deploy**

### 3️⃣ Setup Domain astheron.tech

1. Di Cloudflare Pages → Project → **Custom domains**
2. Add domain: `astheron.tech`
3. Add: `www.astheron.tech`
4. Update DNS records sesuai instruksi

---

## 🎉 Done!
Site akan live di: `https://astheron.tech`
