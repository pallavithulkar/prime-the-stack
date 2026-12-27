# PRIME · The Stack — Premium Wagyu Burger Experience

> A cinematic, scroll-driven microsite for a fictional premium burger brand.
> Built with React 19, Vite, GSAP, and a hand-crafted editorial design system.

[🌐 Live Site](https://pallavithulkar.github.io/prime-the-stack) · [📂 View Frames](#frames)

---

## ✨ Highlights

- **8 immersive sections** — scroll-driven canvas sequences, exploded burger view, anatomy stack, volumetric-fire temperature gauge, ingredient journey, custom stack builder, and editorial manifesto
- **Premium dark design system** — near-black backgrounds (`#0a0a0a`), warm gold accents (`#fbbf24`), Playfair Display SC + Karla typography
- **GSAP + ScrollTrigger** — scrub-based canvas animation for 200-frame sequences (scroll to drive the video)
- **Volumetric fire** — custom canvas particle system with 140 flame/ember/wisp particles, IntersectionObserver pausing for performance
- **React 19 + StrictMode** — concurrent rendering, localStorage-backed cart with optimistic UI
- **Fully accessible** — WCAG 2.1 AA: skip links, ARIA landmarks, keyboard navigation, reduced-motion support, focus management
- **Fully responsive** — mobile hamburger nav, fluid layouts, safe-area aware

---

## 🚀 Run Locally

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

---

## 📁 Project Structure

```
src/
  App.jsx              — Section composition + OrderProvider
  main.jsx             — Root with StrictMode
  index.css            — Design system tokens + global styles
  context/
    OrderContext.jsx   — Cart, drawer state, toast, localStorage persistence
  components/
    Navbar.jsx         — Sticky nav, cart badge, active section indicator
    ScrollStage.jsx    — 200-frame scroll-driven video sequence (BUILD)
    LineUp.jsx         — 3-burger line-up with 3D tilt cards
    Exploded.jsx       — 200-frame explosion / reassembly sequence
    TheStack.jsx       — Layered anatomy with scrubbed labels
    Sear.jsx           — Volumetric-fire temperature gauge (canvas particles)
    Craft.jsx          — Build-your-own stack ingredient builder
    Cut.jsx            — Horizontal-scroll ingredient journey
    Story.jsx          — Editorial manifesto + footer
    OrderDrawer.jsx    — Cart + contact + confirmation modal
    MenuOverlay.jsx    — Full menu overlay
    Toast.jsx          — Action confirmation toast

public/
  favicon.svg          — Custom PRIME burger favicon
  frames/              — Pre-rendered frame sequences (video1 + video2, 200 frames each)
  images/              — WebP food photography + ingredient cutouts
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#0a0a0a` | Page background |
| Primary Accent | `#fbbf24` | Gold CTA buttons, highlights |
| Primary Dark | `#d97706` | Amber depth |
| On Foreground | `#f5f0e8` | Primary text (warm off-white) |
| Font Serif | `Playfair Display SC` | Headlines, brand wordmark |
| Font Sans | `Karla` | Body, UI labels, navigation |

---

## 🛠 Tech Stack

| Library | Version | Purpose |
|---------|---------|---------|
| React | 19.2.8 | UI framework |
| Vite | 8.2.2 | Build tool |
| GSAP | 3.15 | Scroll animations, timelines |
| Motion | 13.2 | Micro-interactions |

---

## 📐 Frames

The `ScrollStage` and `Exploded` sections use **200 pre-rendered frame sequences**.

To regenerate frames from source video:

1. Extract frames at your target resolution (e.g. `ffmpeg -i video.mp4 -vf fps=30 frame_%03d.jpg`)
2. Place frame sequences in:
   - `public/frames/video1%20frames/frames_YYYY-MM-DDTHH-MM-SS/` (ScrollStage)
   - `public/frames/video%202%20frames/frames_YYYY-MM-DDTHH-MM-SS/` (Exploded)
3. Update the frame path constants in `ScrollStage.jsx` and `Exploded.jsx`

---

## 📌 Known Limitations & Future Improvements

- **Client-Side Order Flow:** Cart state and order confirmation (`PRIME-XXXX`) are persisted in `localStorage` without a backend order API or payment gateway.
- **Hosting Path:** Default Vite `base: '/'` targets root-domain hosts (Vercel / Netlify). If deploying to a GitHub Pages project subpath, set `base: '/prime-the-stack/'` in `vite.config.js`.

---

## 📄 License

MIT © 2026 PRIME · The Stack
