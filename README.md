# 🏛️ TERRA — Luxury Real Estate 3D Website

A premium 3D real estate website built with **Three.js**, vanilla JS, and CSS animations. Created by **Aman** — Full Stack 3D Web Developer.

![TERRA Preview](https://via.placeholder.com/1200x600/0a0a0a/c9a84c?text=TERRA+Luxury+Real+Estate)

## ✨ Features

- **🌐 Full 3D Hero Scene** — Animated city skyline with floating buildings, particle stars, and mouse parallax
- **🏠 6 Property Cards** — Each with a unique interactive 3D building rendered in WebGL
- **🌍 Rotating 3D Globe** — Earth with property location markers and orbiting satellite
- **💎 3D Diamond Animation** — Crystalline gem with orbiting rings in About section
- **🏡 3D House Wireframe** — Contact section featuring an animated wireframe house
- **✨ Custom Gold Cursor** — Smooth follower cursor with hover effects
- **📜 Scroll Animations** — Fade-up reveals on scroll using IntersectionObserver
- **🔢 Animated Counters** — Stats count up when they enter the viewport
- **🎠 Testimonial Slider** — Auto-advancing with drag support
- **🔍 Property Filters** — Filter by Villa, Penthouse, Estate
- **📱 Fully Responsive** — Mobile-optimized layout
- **⚡ Loading Screen** — Animated progress bar loader
- **📩 Contact Form** — With simulated submission feedback

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| **Three.js r128** | All 3D scenes and WebGL rendering |
| **HTML5 Canvas** | Multiple independent 3D contexts |
| **CSS3** | Animations, grid layouts, custom properties |
| **Vanilla JS** | All interactions, no framework needed |
| **Google Fonts** | Cormorant Garamond + Montserrat |

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/terra-realestate-3d.git

# Open in browser (no build step needed!)
cd terra-realestate-3d
open index.html

# Or use a local dev server
npx serve .
# or
python -m http.server 3000
```

> ⚠️ **Note:** For best results, use a local server (not just opening the file directly) to avoid CORS issues with some browsers.

## 📁 Project Structure

```
terra-realestate-3d/
├── index.html          # Main HTML — all sections
├── css/
│   └── style.css       # All styles, animations, responsive
├── js/
│   └── main.js         # Three.js scenes + all JS logic
└── README.md
```

## 🎨 Design System

| Token | Value |
|-------|-------|
| **Primary Gold** | `#c9a84c` |
| **Dark Background** | `#0a0a0a` |
| **Surface** | `#1a1a1a` |
| **Text** | `#d4cfc5` |
| **Display Font** | Cormorant Garamond |
| **Body Font** | Montserrat |

## 📸 Sections

1. **Hero** — Full-viewport 3D city with animated skyline
2. **Marquee** — Scrolling property type ticker in gold
3. **Properties** — 6 filterable cards with unique 3D models
4. **Global Reach** — Interactive 3D globe with world locations
5. **About** — Company story with 3D diamond sculpture
6. **Testimonials** — Auto-sliding client quotes
7. **Contact** — Form with 3D animated house
8. **Footer** — Full links and credits

## 🌐 Live Demo

> Deploy on GitHub Pages:
> 1. Push to GitHub
> 2. Settings → Pages → Deploy from `main` branch
> 3. Visit `https://YOUR_USERNAME.github.io/terra-realestate-3d`

---

**Built with ❤️ by Aman** — Full Stack 3D Web Developer
