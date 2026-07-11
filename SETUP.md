# SETUP.md — Getting Started & Deployment

This project is a React static single-page application built on Vite and Tailwind CSS. Follow the instructions below to run locally, build, and deploy.

## Prerequisites
- Node.js (version 18.x or higher)
- npm (installed with Node)

---

## Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Local Server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to the address shown (usually `http://localhost:5173/`).

3. **Build the Application**:
   Compiles static assets into the `/dist` directory.
   ```bash
   npm run build
   ```

4. **Preview the Build**:
   Locally serves the built production assets from `/dist` to verify correctness.
   ```bash
   npm run preview
   ```

---

## Vercel Deployment

This project is optimized for direct hosting on **Vercel** with zero configuration required.

1. **Push to GitHub**:
   Commit and push the files to a remote repository on GitHub (or GitLab/Bitbucket).

2. **Import Project to Vercel**:
   - Go to your Vercel Dashboard and click **Add New** > **Project**.
   - Import the GitHub repository for this project.

3. **Configure Project Settings**:
   Vercel will auto-detect Vite. Confirm the following settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install` (default)

4. **Deploy**:
   Click **Deploy**. Vercel will build the React SPA and serve it on a global CDN.
