# Akanksha Kumari — 3D Portfolio

A stunning, interactive 3D portfolio website built with React, Three.js, Tailwind CSS, and Framer Motion.

## ✨ Features

- **3D Interactive Hero** — Particle field, floating distorted spheres, animated torus and icosahedron (Three.js / React Three Fiber)
- **Animated Loading Screen** — Orbiting rings with progress bar
- **Smooth Scroll Navigation** — Sticky glassmorphism navbar
- **Scroll-triggered Animations** — Every section reveals on scroll via Framer Motion
- **Skills Section** — Categorized skill cards + animated proficiency bars
- **Project Cards** — 3D hover effects with glow, color-coded per project
- **Achievements & Education** — Timeline + stat counters
- **Contact Form** — Client-side validation with success state
- **Resume Download** — Direct PDF download button
- **Fully Responsive** — Mobile + Desktop
- **Dark Mode** — Default dark theme with violet/cyan accent palette
- **Deploy-ready** — Vercel + Netlify configs included

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS |
| 3D Graphics | Three.js, React Three Fiber, Drei |
| Animations | Framer Motion |
| Fonts | Syne (display), DM Sans (body), JetBrains Mono |
| Deployment | Vercel / Netlify |

## 🚀 Getting Started

### Prerequisites
- Node.js **18+**
- npm or yarn

### 1. Install dependencies
```bash
cd akanksha-portfolio
npm install
```

### 2. Add your resume PDF (optional)
Place your resume PDF at:
```
public/resume.pdf
```
This enables the "Download Resume" button.

### 3. Update your data
Edit `src/data/resume.js` to customize:
- Your social links (GitHub, LinkedIn)
- Project descriptions and links
- Any other personal details

### 4. Run locally
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### 5. Build for production
```bash
npm run build
```
Output is in the `dist/` folder.

### 6. Preview production build
```bash
npm run preview
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```
Or connect your GitHub repo at [vercel.com](https://vercel.com)

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```
Or drag-drop the `dist/` folder at [netlify.com](https://netlify.com)

## 📁 Project Structure

```
akanksha-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf          ← Add your resume here
├── src/
│   ├── components/
│   │   ├── Loader.jsx       ← Animated loading screen
│   │   ├── Navbar.jsx       ← Sticky glass navbar
│   │   ├── Scene3D.jsx      ← Three.js 3D canvas
│   │   ├── Hero.jsx         ← Landing section
│   │   ├── About.jsx        ← About + experience timeline
│   │   ├── Skills.jsx       ← Skills grid + proficiency bars
│   │   ├── Projects.jsx     ← Project cards with hover effects
│   │   ├── Achievements.jsx ← Wins + education
│   │   ├── Contact.jsx      ← Contact form + info
│   │   └── Footer.jsx       ← Footer with links
│   ├── data/
│   │   └── resume.js        ← ⭐ All your personal data lives here
│   ├── styles/
│   │   └── index.css        ← Global styles + Tailwind
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── netlify.toml
```

## 🎨 Customization

### Change accent colors
Edit `tailwind.config.js` and `src/styles/index.css` CSS variables:
```css
--accent: #7c3aed;    /* violet */
--accent2: #06b6d4;   /* cyan */
```

### Add/remove projects
Edit the `projects` array in `src/data/resume.js`.

### Add real project links
In `src/components/Projects.jsx`, update the "View Project" anchor `href` per project card.

## 📄 License
MIT — free to use and modify.
