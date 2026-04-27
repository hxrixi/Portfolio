# 🌐 My Portfolio

Welcome to my personal portfolio website 🚀  
Built using **React + Vite**, designed with a clean **Google-inspired UI theme**.

---

## ✨ Live Demo
Will be deployed soon using GitHub Pages / Vercel
 
---

## 🚀 Key Highlights

- Responsive design across all devices 📱💻
- Google-inspired clean UI 🎨
- Component-based React architecture ⚛️
- Fast performance using Vite ⚡

## 🧠 About This Project

This portfolio showcases:
- My skills as a developer 💻
- Projects I've built 🛠️
- My learning journey 📚
- Contact information 📩

The design is inspired by Google's clean and minimal UI style.

---
## ⚙️ Tech Stack

- React.js ⚛️
- Vite ⚡
- HTML5 + CSS3 🎨
- JavaScript ✨

---

## 📁 Folder Structure

```
portfolio/
├── index.html                  ← HTML entry point (loads the app)
├── package.json                ← Project dependencies & scripts
├── vite.config.js              ← Vite bundler config
│
└── src/
    ├── main.jsx                ← Mounts React app into index.html
    ├── App.jsx                 ← Root component — assembles all sections
    │
    ├── styles/
    │   └── global.css          ← Global CSS variables, resets, utilities
    │
    └── components/
        ├── Navbar.jsx / .css   ← Fixed top nav with active-section highlight
        ├── Hero.jsx   / .css   ← Landing section with name, title, CTA buttons
        ├── About.jsx  / .css   ← Bio text + info card
        ├── Skills.jsx / .css   ← Skill cards grouped by category
        ├── Projects.jsx / .css ← Project cards with tech stack & links
        ├── Experience.jsx/.css ← Timeline of roles & internships
        ├── Contact.jsx / .css  ← Contact links + validated message form
        └── Footer.jsx / .css  ← Footer with nav links
```

---

## ⚙️ Prerequisites

Make sure you have these installed:
- **Node.js** v18 or later → https://nodejs.org
- **npm** (comes with Node.js)
- **Visual Studio Code** → https://code.visualstudio.com

---

## 🛠️ Setup Instructions (VS Code)

### Step 1 — Open the project folder
1. Launch **VS Code**
2. Go to **File → Open Folder…**
3. Select the `portfolio` folder you downloaded/extracted

### Step 2 — Open the integrated terminal
- Press `` Ctrl + ` `` (backtick) on Windows/Linux  
- Or press `` Cmd + ` `` on Mac  
- Or go to **Terminal → New Terminal**

### Step 3 — Install dependencies
In the terminal, run:
```bash
npm install
```
This downloads React, Vite, and all required packages into a `node_modules/` folder.

### Step 4 — Start the development server
```bash
npm run dev
```
You'll see output like:
```
  VITE v4.x  ready in 300ms
  ➜  Local:   http://localhost:5173/
```

### Step 5 — View in browser
Open your browser and go to:
```
http://localhost:5173
```

Your portfolio is live and hot-reloads on every save! 🎉

---

## 🎨 Customisation Guide

| What to change          | File to edit                         |
|-------------------------|--------------------------------------|
| Your name & tagline     | `src/components/Hero.jsx`            |
| Bio & personal info     | `src/components/About.jsx`           |
| Skills list             | `src/components/Skills.jsx`          |
| Project cards           | `src/components/Projects.jsx`        |
| Work experience         | `src/components/Experience.jsx`      |
| Email / LinkedIn / GitHub | `src/components/Contact.jsx`       |
| Colors & fonts          | `src/styles/global.css` (CSS vars)   |

---

## 📦 Build for Production

To create an optimised production build:
```bash
npm run build
```
Output goes into the `dist/` folder. Deploy it to **Vercel**, **Netlify**, or any static host by simply dragging the `dist/` folder.

---

## 🚢 Deploy to Vercel (free, 1 min)

1. Push your project to a GitHub repository
2. Go to https://vercel.com and sign in with GitHub
3. Click **Add New Project** → import your repo
4. Leave all settings as default → click **Deploy**
5. Your live URL appears in seconds ✅

---

## 🔧 Recommended VS Code Extensions

- **ES7+ React/Redux/React-Native snippets** — React shortcuts
- **Prettier** — Auto-format on save
- **Auto Rename Tag** — Rename JSX tags automatically
- **GitLens** — Enhanced Git integration

---

## 📝 Notes

- The contact form logs to the browser console (`F12 → Console`). To actually send emails, integrate [EmailJS](https://www.emailjs.com) or [Formspree](https://formspree.io).
- All project demo/GitHub links are placeholders — replace them in `Projects.jsx`.
- Google Fonts are loaded via CDN in `index.html`. Works offline once cached.

---

## 📬 Contact

Feel free to reach out via:
- Email: harinimohan385@gmail.com
- LinkedIn: https://www.linkedin.com/in/harini-mohan2007
- GitHub: https://github.com/hxrixi
  
 ---

## 📌 Status
Project is actively being improved and will be deployed soon.
