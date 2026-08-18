# Somya Jain — Portfolio

A React (Vite) single-page portfolio. Dark charcoal/copper theme, real
photography, real dashboards, real certificates — no placeholder content.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

The static site is generated into `dist/`.

---

## Deploy: GitHub → Vercel

### 1. Push to GitHub

```bash
cd somya-portfolio
git init
git add .
git commit -m "Initial portfolio"
gh repo create somya-portfolio --public --source=. --push
```

(No GitHub CLI? Create an empty repo on github.com named `somya-portfolio`,
then:)

```bash
git remote add origin https://github.com/YOUR-USERNAME/somya-portfolio.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to https://vercel.com and sign in with GitHub.
2. Click **New Project** → **Import** your `somya-portfolio` repo.
3. Vercel auto-detects Vite. Leave the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. You'll get a live URL like
   `somya-portfolio.vercel.app` in about a minute.
5. (Optional) Add a custom domain under Project → Settings → Domains.

Every future `git push` to `main` auto-redeploys.

## Project structure

```
src/
  components/     one component + one CSS file per section
  hooks/          scroll-reveal intersection observer
  App.jsx         assembles all sections in order
  index.css       design tokens (colors, type, layout) — edit here to
                  retheme the whole site
public/assets/
  certs/          certificate preview images (PNG, converted from PDF)
  certs_pdf/      original certificate PDFs (linked as downloads)
  dc/             DC Jalandhar internship photos + LOR
  gharwaas/       Gharwaas venture photos + logo
  logos/          institution/employer logos
  photos/         personal photos
  rks/            RKS Wealth SuperApp + practice project screenshots
  workshops/      BNY Mellon workshop photo
  Somya_Jain_CV.pdf
```

## Editing content

- **Colors/fonts**: `src/index.css` (`:root` custom properties)
- **Hero headline/copy**: `src/components/Hero.jsx`
- **Experience timeline**: `src/components/Experience.jsx` (`ROLES` array)
- **Projects**: `src/components/Projects.jsx`
- **Certificates**: `src/components/Certificates.jsx` (`GROUPS` array)
- **Contact info**: `src/components/Contact.jsx`
