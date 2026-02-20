<div align="center">

# ⚡ PulseFuel

### High-octane, zero-sugar energy drinks engineered for peak performance.

[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)

![PulseFuel Hero](https://via.placeholder.com/1200x600/0f172a/10b981?text=PulseFuel+%E2%80%94+Fuel+Your+Unstoppable+Energy)

</div>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Folder Structure](#folder-structure)
- [Deployment](#deployment)
- [Contact](#contact)
- [License](#license)

---

## About

**PulseFuel** is a production-quality, single-page application (SPA) for a high-energy beverage brand. Built with React 19, TypeScript 5, and Tailwind CSS v4, it showcases modern frontend engineering with a visually striking dark UI, smooth micro-animations, and fully interactive business logic.

This project demonstrates:
- **Component-driven architecture** with reusable, typed React components
- **Custom hook** for global cart state management
- **React Router v7** for client-side navigation
- **Tailwind CSS v4** with CSS-based theming and custom `@utility` classes
- **Accessibility-first** patterns (semantic HTML, ARIA labels, keyboard focus)
- **Performance-optimized** build with manual chunk splitting

---

## Features

| Feature | Description |
|---|---|
| 🎨 **Animated Hero** | Full-viewport hero with floating orbs, shimmer effects, and a rotating CSS can |
| 🍋 **Flavor Selector** | Dynamic flavor switcher that changes the product visual, color scheme, and stats in real time |
| 🛒 **Cart System** | Add, remove, and update quantities with live price calculation |
| 🔔 **Subscribe & Save** | Per-item subscription toggle with a 15% discount applied instantly |
| 📦 **Shop Page** | Full product listing with inline quantity controls and a sticky cart sidebar |
| 🗺️ **Store Locator** | Searchable store list with an interactive map-style pin selector |
| 💊 **Nutrition Modal** | Full nutrition facts panel and ingredient list per flavor |
| 📬 **Contact Form** | Validated contact form with success state and all required business details |
| 📧 **Newsletter** | Footer email subscription with client-side regex validation |
| 📱 **Responsive** | Fully responsive across mobile, tablet, and desktop |
| 🌑 **Dark Mode** | Dark-first design with glassmorphism effects and emerald accent palette |
| 🚀 **SEO Ready** | Meta description, semantic `<h1>` hierarchy, and Inter font via Google Fonts |

---

## Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev) with [Vite 7](https://vitejs.dev) |
| **Language** | [TypeScript 5.9](https://www.typescriptlang.org) — strict mode |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) + Custom CSS Animations |
| **Routing** | [React Router v7](https://reactrouter.com) |
| **Icons** | [Lucide React](https://lucide.dev) |
| **Build Tool** | [Vite](https://vitejs.dev) with `@vitejs/plugin-react` |
| **Linting** | ESLint + `typescript-eslint` + `eslint-plugin-react-hooks` |
| **Package Manager** | npm |

---

## Screenshots

> Replace placeholder images with real screenshots after deployment.

| Page | Preview |
|---|---|
| **Home — Hero** | ![Hero](https://via.placeholder.com/600x338/0f172a/10b981?text=Home+Hero) |
| **Flavor Selector** | ![Flavors](https://via.placeholder.com/600x338/0f172a/10b981?text=Flavor+Selector) |
| **Shop + Cart** | ![Shop](https://via.placeholder.com/600x338/0f172a/10b981?text=Shop+%2B+Cart) |
| **Store Locator** | ![Stores](https://via.placeholder.com/600x338/0f172a/10b981?text=Store+Locator) |
| **Contact** | ![Contact](https://via.placeholder.com/600x338/0f172a/10b981?text=Contact+Page) |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18.0.0 — [Download](https://nodejs.org)
- **npm** ≥ 9.0.0 (bundled with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/pulsefuel.git

# 2. Move into the project directory
cd pulsefuel

# 3. Install dependencies
npm install
```

### Running Locally

```bash
# Start the development server at http://localhost:5173
npm run dev
```

### Type Checking

```bash
# Run TypeScript compiler without emitting files
npm run type-check
```

### Linting

```bash
npm run lint
```

### Building for Production

```bash
# Compile TypeScript + bundle with Vite
npm run build

# Preview the production build locally
npm run preview
```

The production bundle will be output to `./dist/`.

---

## Folder Structure

```
pulsefuel/
├── public/                     # Static public assets
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── FlavorSelector.tsx  # Dynamic flavor switcher + nutrition modal
│   │   ├── Footer.tsx          # Footer with newsletter form
│   │   ├── Hero.tsx            # Animated hero section
│   │   ├── Navbar.tsx          # Responsive navigation + cart badge
│   │   ├── ProductCard.tsx     # Individual product card
│   │   └── SubscriptionToggle.tsx  # Subscribe & Save toggle
│   ├── data/
│   │   └── products.ts         # Product catalog + store locations data
│   ├── hooks/
│   │   └── useCart.ts          # Cart state management hook
│   ├── routes/
│   │   ├── Home.tsx            # Home page (Hero + Features + FlavorSelector + CTA)
│   │   ├── Products.tsx        # Product grid page
│   │   ├── Shop.tsx            # Shop page with cart sidebar
│   │   ├── StoreLocator.tsx    # Interactive store finder
│   │   ├── Contact.tsx         # Contact form + business info
│   │   └── NotFound.tsx        # 404 page
│   ├── App.tsx                 # Root component — routing + cart drawer
│   ├── main.tsx                # React entry point
│   └── index.css               # Tailwind v4 base + custom animations
├── index.html                  # HTML entry point with SEO meta tags
├── vite.config.ts              # Vite configuration
├── tsconfig.app.json           # TypeScript config (strict mode)
├── postcss.config.js           # PostCSS with @tailwindcss/postcss
├── vercel.json                 # Vercel deployment config (SPA rewrites)
├── netlify.toml                # Netlify deployment config
├── .gitignore
└── package.json
```

---

## Deployment

### ▲ Deploy to Vercel (Recommended)

```bash
# Install the Vercel CLI
npm install -g vercel

# From the project root, deploy
vercel

# For production deployment
vercel --prod
```

Or connect your GitHub repository directly at [vercel.com/new](https://vercel.com/new).

**Environment:** No environment variables are required. Vercel auto-detects Vite.

---

### ● Deploy to Netlify

```bash
# Install the Netlify CLI
npm install -g netlify-cli

# Build and deploy
netlify deploy --build --prod
```

Or import via the [Netlify dashboard](https://app.netlify.com/start):
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

---

### 🐙 GitHub Pages

> For GitHub Pages, change `base` in `vite.config.ts` from `'/'` to `'/pulsefuel/'` (your repo name).

```bash
# Install the gh-pages tool
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

npm run deploy
```

---

### Git Setup & Pushing to GitHub

```bash
# Initialize Git in the project root (if not already done)
git init

# Stage all files
git add .

# Initial commit
git commit -m "feat: initial PulseFuel production release"

# Add your GitHub remote (replace with your actual repository URL)
git remote add origin https://github.com/your-username/pulsefuel.git

# Push to main branch
git push -u origin main
```

---

## Contact

| Channel | Details |
|---|---|
| 📧 Email | [hello@pulsefuel.com](mailto:hello@pulsefuel.com) |
| 📞 Phone | [+1 310-555-0144](tel:+13105550144) |
| 📍 Address | 1200 Energy Blvd, Los Angeles, CA 90015 |
| 📸 Instagram | [@pulsefuel](https://instagram.com/pulsefuel) |

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with ⚡ by **PulseFuel Inc.** — *Fuel Your Unstoppable Energy*

</div>
