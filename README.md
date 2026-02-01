# Eventify - Event Management Platform

A modern, full-stack event booking and management platform featuring a premium public-facing landing page and a comprehensive admin dashboard.

## 🏗 Project Structure

```
Eventify1/
├── public-site/          # Public landing page (HTML + Vanilla JS + SCSS)
├── admin-dashboard/      # Admin dashboard (React + Vite + SCSS)
├── shared/              # Shared design system (SCSS variables, components)
└── package.json         # Root package.json for SCSS compilation
```

## ✨ Features

### Public Site
- 🎨 Premium UI with gradients, glassmorphism, and smooth animations
- 🔍 Event filtering by category (Music, Tech, Art)
- 📱 Fully responsive design
- 🎭 Interactive booking modal
- 🧭 Smooth scroll navigation

### Admin Dashboard
- 🚀 React SPA with React Router
- 📊 Dashboard overview with stats cards
- 📋 Event management with data tables
- ➕ Create/Edit events via modal forms
- 🎨 Consistent design system with shared SCSS

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/eventify.git
cd eventify
```

2. **Install root dependencies** (for SCSS compilation)
```bash
npm install
```

3. **Install admin dashboard dependencies**
```bash
cd admin-dashboard
npm install
cd ..
```

## 🔧 Development

### Option 1: Run Both Concurrently (Recommended)

**Terminal 1 - Public Site:**
```bash
npx serve public-site
```
Then open: `http://localhost:3000`

**Terminal 2 - Admin Dashboard:**
```bash
cd admin-dashboard
npm run dev
```
Then open: `http://localhost:5173`

### Option 2: Individual Commands

**Public Site Only:**
```bash
# Compile SCSS (one-time)
npm run build:public

# Serve the site
npx serve public-site
```

**Admin Dashboard Only:**
```bash
cd admin-dashboard
npm run dev
```

### Watch Mode (Auto-compile SCSS)
```bash
# Public site SCSS auto-compilation
npm run watch:public
```

## 📦 Build for Production

**Public Site:**
```bash
npm run build:public
# Output: public-site/assets/css/style.css
```

**Admin Dashboard:**
```bash
cd admin-dashboard
npm run build
# Output: admin-dashboard/dist/
```

## 🎨 Design System

The shared design system (`shared/styles/`) provides:
- **Variables**: Colors, typography, spacing, shadows
- **Components**: Buttons, cards, forms, modals
- **Mixins**: Reusable SCSS utilities

Both the public site and admin dashboard import from this shared system using:
```scss
@use '@shared/styles/index' as shared;
```

## 📂 Key Files

- `public-site/index.html` - Landing page
- `public-site/src/scripts/main.js` - JS entry point
- `admin-dashboard/src/App.jsx` - React app entry
- `shared/styles/_variables.scss` - Design tokens

## 🌐 Deployment

### GitHub Setup

1. **Initialize Git** (if not already done)
```bash
git init
```

2. **Create `.gitignore`**
```
node_modules/
dist/
build.log
*.log
.DS_Store
```

3. **Commit your code**
```bash
git add .
git commit -m "Initial commit: Eventify platform"
```

4. **Create GitHub repository**
   - Go to https://github.com/new
   - Create a new repository named `eventify`
   - **Do NOT** initialize with README (we already have one)

5. **Push to GitHub**
```bash
git remote add origin https://github.com/YOUR_USERNAME/eventify.git
git branch -M main
git push -u origin main
```

### Deploy Public Site (GitHub Pages)

1. **Build the public site**
```bash
npm run build:public
```

2. **Enable GitHub Pages**
   - Go to your repo → Settings → Pages
   - Source: Deploy from a branch
   - Branch: `main` → `/public-site` folder
   - Save

3. **Access your site**
   - URL: `https://YOUR_USERNAME.github.io/eventify/`

### Deploy Admin Dashboard (Vercel/Netlify)

**Vercel:**
```bash
cd admin-dashboard
npx vercel
```

**Netlify:**
```bash
cd admin-dashboard
npm run build
npx netlify deploy --prod --dir=dist
```

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3 (SCSS), Vanilla JavaScript (ES6 Modules)
- **Admin**: React 18, React Router v6, Vite
- **Styling**: SCSS with shared design system
- **Build Tools**: Vite, Sass compiler

## 📝 Scripts Reference

**Root (`package.json`):**
- `npm run build:public` - Compile public site SCSS
- `npm run watch:public` - Watch public site SCSS

**Admin (`admin-dashboard/package.json`):**
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🙏 Acknowledgments

- Design inspiration from modern SaaS platforms
- Icons: Material Icons (placeholder)
- Images: Unsplash

---

**Built with ❤️ using React, SCSS, and Vanilla JS**
