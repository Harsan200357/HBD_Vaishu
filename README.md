# A Little World Made Just For You, Vaishu ❤️

A romantic vintage floral scrapbook birthday surprise website created by **Harshan** for **Vaishnavi (Vaishu)** — celebrating her birthday on **December 29, 2026** and their **1.7-year** journey together.

## Tech Stack

- **Frontend:** React 18, Vite, JavaScript, HTML5, CSS3
- **Animations:** Framer Motion + CSS Keyframe Animations (respects `prefers-reduced-motion`)
- **Icons:** Lucide React
- **Hosting:** Vercel (Static Frontend, Free Hobby Plan compatible)

## Local Development

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Deploying to Vercel via GitHub

1. **Create a GitHub Repository**
   - Sign in to [GitHub](https://github.com) and create a new repository (e.g., `vaishu-birthday`).
   - Keep it public or private (both work with Vercel).

2. **Upload the Project to GitHub**
   From inside the `vaishu-birthday` folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Vaishu birthday surprise website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/vaishu-birthday.git
   git push -u origin main
   ```

3. **Connect GitHub to Vercel & Import**
   - Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
   - Click **Add New... → Project**.
   - Select your `vaishu-birthday` repository and click **Import**.

4. **Verify Build Settings & Deploy**
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
   - No environment variables or database are required.
   - Click **Deploy**.

5. **Your Live URL**
   - Once deployment finishes, Vercel gives you a live URL such as `https://vaishu-birthday.vercel.app` (exact subdomain depends on availability).

6. **Updating the Website Later**
   - Edit files locally, test with `npm run build`, then commit and push to `main`:
     ```bash
     git add .
     git commit -m "Update birthday message"
     git push
     ```
   - Vercel automatically rebuilds and updates the live website.
