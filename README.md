# Developer Portfolio

React + Vite + Tailwind CSS + Framer Motion.

## Setup
1. Install Node.js 18+ from nodejs.org
2. `npm install`
3. `npm run dev` then open http://localhost:5173
4. `npm run build` creates the production files in `dist/`

## Personalise
- Edit `src/data/portfolio.js` (name, about, skills, projects, timeline, links)
- Add `public/profile.jpg` (your photo, WebP/JPG under 200 KB) and `public/resume.pdf`
- Replace the Formspree URL with your own form id
- Change page title in `index.html`

## Deploy
- Quick: push to Netlify or Vercel.
- AWS: create an S3 bucket + CloudFront, add the variables listed in `.gitlab-ci.yml`, and push to `main`.
