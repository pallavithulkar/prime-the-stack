# PRIME · THE STACK — Prompt & Solution History

This document records the full chronological history of user prompts, technical decisions, code implementations, bug diagnoses, and verification results for **PRIME · THE STACK** in `E:\burger`.

---

## Phase 1: Environment Setup, Skills & MCP Server Connections

### Prompt 1.1: Install UI/UX Pro Max Skill
**User Request:**
```text
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

**Solution & Actions Executed:**
1. Cloned repository `nextlevelbuilder/ui-ux-pro-max-skill` to global skills folder `C:\Users\Thulkar\.gemini\config\skills\ui-ux-pro-max-skill`.
2. Extracted and copied all 7 design sub-skills directly into global skills root `C:\Users\Thulkar\.gemini\config\skills\`:
   - `ui-ux-pro-max` (79 styles, 192 product palettes, 74 font pairings, 119 UX guidelines, 25 chart types, 22 technology stacks)
   - `ui-styling` (Tailwind CSS, shadcn/ui component styling)
   - `design-system` (Tokens, CSS variables)
   - `design` (Logo, CIP, presentation orchestration)
   - `brand` (Brand identity & voice)
   - `slides` (HTML / Chart.js presentations)
   - `banner-design` (Multi-platform banner layouts)
3. Tested search execution: `python "C:\Users\Thulkar\.gemini\config\skills\ui-ux-pro-max\scripts\search.py" "minimal dark saas" --domain style`.

---

### Prompt 1.2: Install find-skill Engine
**User Request:**
```text
[fockus/claude-skill-find-skill: Discover and install Claude Code skills from 12 community and official sources](https://github.com/fockus/claude-skill-find-skill) mujhe ise b install krna hai
```

**Solution & Actions Executed:**
1. Cloned `fockus/claude-skill-find-skill` to `C:\Users\Thulkar\.gemini\config\skills\find-skill`.
2. Verified `SKILL.md` skill discovery configuration covering 14 community and official sources (Anthropic, skills.sh, Vercel, Composio, VoltAgent, etc.).

---

### Prompt 1.3: Connect 21st.dev MCP Server
**User Request:**
Connect 21st.dev MCP server using provided API Key.

**Solution & Actions Executed:**
1. Updated global MCP configuration [`C:\Users\Thulkar\.gemini\config\mcp_config.json`](file:///C:/Users/Thulkar/.gemini/config/mcp_config.json).
2. Added `21st` MCP server definition:
   ```json
   "21st": {
     "command": "npx",
     "args": [
       "-y",
       "mcp-remote",
       "https://21st.dev/api/mcp",
       "--header",
       "x-api-key: 21st_sk_2edf2d48fdc3ecd3a978c168d89e01aa0d5d0f538d8dba34e71616f243e3ab22"
     ],
     "serverUrl": "https://21st.dev/api/mcp",
     "headers": {
       "x-api-key": "21st_sk_2edf2d48fdc3ecd3a978c168d89e01aa0d5d0f538d8dba34e71616f243e3ab22"
     }
   }
   ```

---

## Phase 2: Stage 1 — BUILD / ScrollStage Hero

### Prompt 2.1: Initial Inspection & Asset Inventory
**User Request:**
Inspect `E:\burger` project structure, assets, and frame counts without modifying files.

**Solution & Actions Executed:**
1. Inspected `package.json` (Vite, React 19, GSAP `^3.15.0`, Motion `^13.2.0`).
2. Cataloged 15 food images in `public/images/`.
3. Cataloged video file in `public/video/cheese ball video.mp4.mp4`.
4. Verified exact frame counts:
   - Video 1: 200 frames (`public/frames/video1 frames/frames_2026-09-03T05-45-05/001.jpg` to `200.jpg`).
   - Video 2: 200 frames (`public/frames/video 2 frames/frames_2026-09-03T07-31-13/001.jpg` to `200.jpg`).

---

### Prompt 2.2: Build Stage 1 Hero Canvas Flip-Book Engine
**User Request:**
Create full-screen HTML5 Canvas flip-book hero advancing through 200 frames of Video 1 on scroll.

**Solution & Actions Executed:**
1. Created [`src/components/ScrollStage.jsx`](file:///e:/burger/src/components/ScrollStage.jsx):
   - Preloaded 200 frame images asynchronously.
   - Displayed cinematic loading overlay (`PRIME / THE STACK / LOADING X%`).
   - Rendered sticky canvas (`100vw x 100vh`) inside a `400vh` outer container.
   - Mapped scroll progress `0 -> 1` to frame index `1 -> 200`.
   - Used `requestAnimationFrame` loop with ref-based frame caching to prevent duplicate draws and avoid React state updates on scroll.
   - Implemented canvas aspect-ratio `cover` math and `devicePixelRatio` scaling (capped at 2).
2. Created [`src/components/ScrollStage.css`](file:///e:/burger/src/components/ScrollStage.css) with `#000000` dark theme.
3. Updated [`src/index.css`](file:///e:/burger/src/index.css) and [`src/App.jsx`](file:///e:/burger/src/App.jsx).

---

### Prompt 2.3: Stage 1 Bug Diagnosis & Minimal Fix
**User Request:**
Diagnose why scroll was not advancing past frame 001 in browser.

**Diagnosis & Root Cause:**
In [`src/index.css`](file:///e:/burger/src/index.css), `html, body` had `height: 100%; overflow-x: hidden;`. This locked the document root scroll height to `100vh`, suppressing `window.addEventListener('scroll')` events and disabling CSS `position: sticky`.

**Minimal Fix Applied:**
Changed `overflow-x: hidden;` to `overflow-x: clip;` and removed `height: 100%;` from `html, body` in [`src/index.css`](file:///e:/burger/src/index.css).

---

## Phase 3: Stage 2 — LINE-UP (The Menu)

### Prompt 3.1: Build Stage 2 Menu Section
**User Request:**
Build Stage 2 LINE-UP with strict Stage 1 isolation (do NOT touch Stage 1 files).

**Solution & Actions Executed:**
1. Created [`src/components/LineUp.jsx`](file:///e:/burger/src/components/LineUp.jsx):
   - Editorial header (`LINE-UP` / `CHOOSE YOUR STACK`).
   - 3 Luxury Menu Cards using existing photography:
     - **THE SMOKE** ($28) — `01_hero_the-smoke.webp.png` (*Smoked Bacon · Aged Cheddar*)
     - **THE CLASSIC** ($38) — `02_hero_the-classic.webp.png` (*Wagyu Smash · Clean Menu Shot - Signature Selection*)
     - **THE TRUFFLE** ($48) — `03_hero_the-truffle.webp.png` (*Black Truffle · Truffle Mayo*)
   - Pointer 3D tilt engine on desktop (`rotateX`, `rotateY`, `scale`) with smooth mouse-leave reset.
   - GSAP ScrollTrigger staggered entrance animation.
2. Created [`src/components/LineUp.css`](file:///e:/burger/src/components/LineUp.css):
   - 3-column wide desktop grid with CSS 3D perspective (`perspective: 1000px`).
   - Single-column stacked mobile layout without pointer tilt dependencies.
3. Updated [`src/App.jsx`](file:///e:/burger/src/App.jsx) to render `<LineUp />` after `<ScrollStage />`.

---

## Phase 4: Stage 3 — OVERVIEW / THE STACK (Anatomical Burger Reveal)

### Prompt 4.1: Build Stage 3 Anatomical Layer Reveal
**User Request:**
Build Stage 3 OVERVIEW / THE STACK with strict Stage 1 & Stage 2 isolation.

**Solution & Actions Executed:**
1. Created [`src/components/TheStack.jsx`](file:///e:/burger/src/components/TheStack.jsx):
   - Editorial header (`OVERVIEW` / `THE STACK`).
   - 4 Anatomical Layers using existing ingredient photography:
     1. **BRIOCHE BUN** — `15_ingredient_brioche-bun.webp.png` (*Sesame · Toasted*)
     2. **TRUFFLE MAYO** — `11_ingredient_truffle-mayo.webp.png` (*Black Truffle · House Aioli*)
     3. **AGED CHEDDAR** — `09_ingredient_aged-cheddar.webp.png` (*Aged 12 Months · Melted*)
     4. **WAGYU PATTY** — `08_ingredient_wagyu-patty.webp.png` (*100% Wagyu · Maillard Sear*)
   - GSAP ScrollTrigger timeline (`scrub: 1` over `250vh` pin height) animating layers upward from below into an assembled burger stack with synchronized side labels.
   - Smooth reverse disassembly on scroll-up.
2. Created [`src/components/TheStack.css`](file:///e:/burger/src/components/TheStack.css).
3. Updated [`src/App.jsx`](file:///e:/burger/src/App.jsx) to render `<TheStack />` after `<LineUp />`.

---

### Prompt 4.2: Second Visual Refinement — Photographic Dark Space Compositing
**User Request:**
Eliminate rectangular photo box borders. Make ingredients float seamlessly as organic photographic objects in pure black space (`#000000`). Scale images to ~500px (~50% viewport width). Add a final scroll hold.

**Solution & Actions Executed:**
1. Refined [`src/components/TheStack.css`](file:///e:/burger/src/components/TheStack.css):
   - Applied per-ingredient organic elliptical clip-paths (`clip-path: ellipse(...)`) to cut outer rectangular studio slate borders.
   - Applied CSS `mix-blend-mode: screen` and `-webkit-mask-image: radial-gradient(ellipse at center, #000000 30%, transparent 82%)` so dark background pixels drop to 100% transparency against `#000000`.
   - Adjusted contrast/brightness thresholding (`filter: contrast(1.35-1.42) brightness(0.88-0.94)`).
   - Increased central composition width to `500px` (~48-52% of desktop viewport width) and layer vertical overlap (`margin-top: -95px`).
   - Polished mobile responsive vertical spacing for zero label collision.
2. Updated [`src/components/TheStack.jsx`](file:///e:/burger/src/components/TheStack.jsx):
   - Set timeline scroll end to `+=240%` with a dedicated visual hold step (`tl.to({}, { duration: 0.6 })`) before section unpinning.

---

## Build & Quality Verification Summary

| Stage | Files Created / Modified | Compilation (`npm run build`) | Browser Verification |
| :--- | :--- | :--- | :--- |
| **Stage 1 (BUILD)** | `ScrollStage.jsx`, `ScrollStage.css`, `index.css` | `✓ Passed` | **PASSED**: 200-frame canvas scrubbing verified in browser. |
| **Stage 2 (LINE-UP)** | `LineUp.jsx`, `LineUp.css`, `App.jsx` | `✓ Passed (8.51s)` | **PASSED**: 3D tilt menu cards & staggered reveal verified. |
| **Stage 3 (THE STACK)** | `TheStack.jsx`, `TheStack.css`, `App.jsx` | `✓ Passed (14.83s)` | **PASSED**: Seamless floating photographic stack & reverse scrub verified. |
