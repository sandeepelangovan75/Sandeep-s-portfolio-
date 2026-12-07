# Deploying HELIO DRAKON to GitHub & Vercel

## 1. Local Verification

```bash
npm install
npm run lint
npm run build
```

## 2. Push to GitHub

```bash
git init
git add .
git commit -m "Initial HELIO DRAKON personal developer universe"
git branch -M main
git remote add origin https://github.com/<your-username>/helio-drakon.git
git push -u origin main
```

## 3. Deploy on Vercel

1. Sign in to Vercel and select **Add New Project**.
2. Import your `helio-drakon` GitHub repository.
3. Confirm build settings (auto-detected from `vercel.json`):
   - **Framework Preset**: Vite
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Optional Environment Variables in Vercel Project Settings:
   - `VITE_CONTACT_EMAIL`
   - `VITE_GITHUB_URL`
   - `VITE_LINKEDIN_URL`
   - `VITE_CONTACT_ENDPOINT` (optional Formspree/Web3Forms HTTPS endpoint)
5. Deploy. Client-side routes (`/about`, `/projects/dasasurya`, `/resume`, etc.) are automatically rewritten to `/index.html` via `vercel.json`.
