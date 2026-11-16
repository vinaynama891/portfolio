# CodeCraft Portfolio 🚀

A modern, high-performance, dark-glowing 100% frontend developer portfolio inspired by the CodeCraft design. Built with **React + Vite + Tailwind CSS**.

---

## 📁 Project Structure

```
Portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Sticky navbar with glow indicator & Hire Me CTA
│   │   ├── Hero.jsx               # Glowing developer portal + code snippet widget
│   │   ├── About.jsx              # 4 Glassmorphism stat cards & bio
│   │   ├── Skills.jsx             # Animated glowing progress bars & icons
│   │   ├── Projects.jsx           # Featured Project cards + category filters
│   │   ├── TestimonialContact.jsx # CTA + Testimonial + Social info
│   │   ├── ContactModal.jsx       # Interactive client-side contact form
│   │   ├── ProjectModal.jsx       # Deep dive project view & demo links
│   │   └── Footer.jsx             # Copyright & attribution
│   ├── data/
│   │   └── portfolioData.js       # Portfolio profile & project data
│   ├── services/
│   │   └── api.js                 # Pure client-side submission handler
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json                    # Vercel SPA routing configuration
└── vite.config.js
```

---

## ⚡ Quick Start (Local Development)

### Run the App:
```bash
npm install
npm run dev
# App will run on http://localhost:5173
```

---

## 🚀 Deploy (1-Click Static Frontend)

### Deploy to Vercel:
1. Import your Git repository on Vercel.
2. Root Directory: `./` (leave default).
3. Framework Preset: `Vite`.
4. Click **Deploy**!

### Deploy to Netlify / GitHub Pages:
- Build command: `npm run build`
- Output directory: `dist`
