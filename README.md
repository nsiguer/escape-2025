# Escape 2025 - Torch Game

A simple static website featuring an interactive torch game where you can reveal a hidden image by moving your mouse. The image only appears in dark mode, and in light mode, only the torch icon is visible.

## Features

- 🔦 Interactive torch effect that reveals hidden images
- 🌙 Dark mode detection - image only visible in dark mode
- ⚡ Built with Next.js 16, TypeScript, and Tailwind CSS
- 📱 Responsive design

## Getting Started

First, make sure you have your image file in the `public` folder (e.g., `public/map.jpg`), then update the image path in `app/page.tsx`.

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Setup

1. Add your image to the `public` folder
2. Update the `imagePath` in `app/page.tsx` to match your image filename
3. The image should be in formats: `.jpg`, `.jpeg`, `.png`, or `.webp`

## Deploy on Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project"
4. Import your Git repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. For production deployment:
   ```bash
   vercel --prod
   ```

### Configuration

The project includes a `vercel.json` file with the following settings:
- Node.js version: 20.x
- Framework: Next.js (auto-detected)
- Build command: `npm run build`

### Important Notes

- Make sure your image file is committed to the repository (in the `public` folder)
- The project will automatically build and deploy on Vercel
- Environment variables can be added in the Vercel dashboard if needed

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Next.js Deployment Documentation](https://nextjs.org/docs/app/building-your-application/deploying)
