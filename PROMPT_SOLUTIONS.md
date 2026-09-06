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
2. Added `21st` MCP server definition with API key header.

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
   - Applied CSS `mix-blend-mode: screen` and `-webkit-mask-image: radial-gradient(...)` so dark background pixels drop to 100% transparency against `#000000`.
   - Increased central composition width to `500px` (~48-52% of desktop viewport width) and layer vertical overlap (`margin-top: -95px`).
2. Updated [`src/components/TheStack.jsx`](file:///e:/burger/src/components/TheStack.jsx):
   - Set timeline scroll end to `+=240%` with a dedicated visual hold step (`tl.to({}, { duration: 0.6 })`) before section unpinning.

---

### Prompt 4.3: Third Visual Refinement — Eliminating Geometric Cut-Lines & Slate Texture Shadows
**User Request:**
Eliminate hard cut lines across gold fork and cheese pull top. Ensure zero rectangular box outlines exist.

**Solution & Actions Executed:**
1. Removed all hard `clip-path: ellipse(...)` rules from [`src/components/TheStack.css`](file:///e:/burger/src/components/TheStack.css).
2. Increased contrast thresholding to `contrast(1.65 - 1.85)` and adjusted brightness to `0.78 - 0.85` across all 4 layers.
3. Retained `mix-blend-mode: screen` and ultra-soft radial alpha vignetting so studio slate background shadows drop to pure `#000000` (making them 100% transparent).

---

## Phase 5: Stage 4 — SEAR (Volumetric Fluid Fire Simulation)

### Prompt 5.1: Build Stage 4 SEAR Temperature Progression & Volumetric Fire
**User Request:**
Implement Stage 4 SEAR with temperature progression (`0°C -> 260°C`), sticky scroll scrubbing, thermometer progression, and realistic volumetric grill fire simulation.

**Solution & Actions Executed:**
1. Created [`src/components/Sear.jsx`](file:///e:/burger/src/components/Sear.jsx):
   - Sticky scroll track architecture (`350vh` outer track, `100vh` sticky viewport).
   - Temperature progression mapping (`0°C -> 260°C`) with dynamic label shifts (`RAW -> SEARING -> MAXIMUM FLAVOUR`).
   - Volumetric Fluid Fire simulation canvas: 75 procedural organic alpha fire plumes with thermodynamic color mapping (`white-hot core #fffcdc` → `intense gold-orange #ffaf14` → `deep red-amber #eb3c0f` → transparent smoke edge).
   - Canvas `globalCompositeOperation = 'screen'` rendering soft photographic grill flames with intense glowing core line and 45 upward-rising glowing micro-embers.
2. Created [`src/components/Sear.css`](file:///e:/burger/src/components/Sear.css).
3. Registered `<Sear />` in [`src/App.jsx`](file:///e:/burger/src/App.jsx).

---

## Phase 6: Stage 5 — CRAFT / BUILD YOUR STACK (Burger Configurator & Visual Fix)

### Prompt 6.1: Build Stage 5 Interactive Burger Builder
**User Request:**
Create Section 05 CRAFT / BUILD YOUR STACK as an interactive luxury burger configurator.

**Solution & Actions Executed:**
1. Created [`src/components/Craft.jsx`](file:///e:/burger/src/components/Craft.jsx):
   - Editorial header (`CRAFT` / `BUILD YOUR STACK` / `CHOOSE YOUR INGREDIENTS`).
   - 8 Ingredient controls (`BUN`, `PATTY`, `CHEDDAR`, `BACON`, `TRUFFLE MAYO`, `PICKLE`, `LETTUCE`, `ONION`).
   - Action buttons: `RESET` (restores signature stack) and `ORDER NOW` (triggers full-screen glassmorphic confirmation modal toast "PRIME SELECTION — CUSTOM STACK RESERVED").
2. Created [`src/components/Craft.css`](file:///e:/burger/src/components/Craft.css).
3. Registered `<Craft />` in [`src/App.jsx`](file:///e:/burger/src/App.jsx).

---

### Prompt 6.2: Craft Critical Visual Composition & Background Box Fix
**User Request:**
"The current CRAFT implementation is visually incorrect... ingredients appearing like stacked cards, visible photo rectangles... Each ingredient must occupy its own physical layer with visible spacing... When an ingredient is removed, surrounding active layers collapse smoothly to close the gap."

**Solution & Actions Executed:**
1. **Dynamic Flexburger Stack & Automatic Gap Collapse**:
   - Replaced static Y offset overlays with a vertical flex column stack (`.craft-stack-flex`).
   - When an ingredient (e.g. `bacon`, `cheddar`) is deselect/toggled OFF, its layer container collapses to `height: 0` with a smooth `0.42s` cubic-bezier transition, causing surrounding active layers to slide together and close the vertical gap seamlessly.
2. **Organic Feather Masking & Background Crushing**:
   - Applied `filter: contrast(3.6) brightness(0.68) saturate(1.1)`, `mix-blend-mode: screen`, and `clip-path: ellipse(46% 40% at 50% 50%)` to `.layer-crop-container`.
   - All studio dark slate background pixels (`< #252525`) drop to pure `#000000` black (100% transparent). Zero rectangular photo boundary boxes exist around food.
3. **Full-Screen Toast Modal Fix**:
   - Moved `{orderToast && (...)}` to top-level section container outside transformed elements, ensuring the modal overlay renders full-screen with backdrop blur.

---

## Phase 7: Stage 6 — CUT / INGREDIENT JOURNEY

### Prompt 7.1: Build Stage 6 Horizontal Ingredient Journey
**User Request:**
Implement Section 06 CUT / INGREDIENT JOURNEY. Desktop: 300vh outer track with sticky 100vh viewport; vertical scroll drives horizontal journey from Left to Right through 7 ingredients. Isolated food objects with zero photo background boxes. Mobile: native touch swipe with CSS scroll snapping.

**Solution & Actions Executed:**
1. Created [`src/components/Cut.jsx`](file:///e:/burger/src/components/Cut.jsx):
   - Desktop sticky track architecture (`300vh` outer track, `100vh` sticky viewport).
   - GSAP ScrollTrigger timeline scrubbing horizontal track (`.cut-track`) from `x: 0` to `x: -(track.scrollWidth - window.innerWidth)` based on vertical scroll progress.
   - 7 Ingredient Panels:
     1. `01 / WAGYU PATTY` — "100% WAGYU" / "MAILLARD SEAR"
     2. `02 / AGED CHEDDAR` — "AGED 12 MONTHS" / "MELTED SLOW"
     3. `03 / SMOKED BACON` — "APPLEWOOD" / "SLOW SMOKED"
     4. `04 / TRUFFLE MAYO` — "PERIGORD BLACK" / "EMULSIFIED"
     5. `05 / CARAMELISED ONION` — "SLOW COOKED" / "SWEET SAVOURY"
     6. `06 / HOUSE PICKLE` — "DILL BRINE" / "ACID BALANCE"
     7. `07 / BRIOCHE BUN` — "GOLDEN BUTTER" / "TOASTED CROWN"
   - Active focus scaling (`scale: 1.06`, opacity 1.0; inactive panels scale down `0.9` and dim to `0.35`).
   - Bottom timeline indicator (`01 / 07` to `07 / 07`) with a live gold progress bar.
2. Created [`src/components/Cut.css`](file:///e:/burger/src/components/Cut.css):
   - Applied high-contrast background crushing (`filter: contrast(3.6) brightness(0.68)`), organic elliptical radial masks, and `mix-blend-mode: screen`. ZERO rectangular photo boxes exist.
   - Mobile styling (`@media (max-width: 768px)`): native horizontal swipe with `scroll-snap-type: x mandatory` and zero page-level horizontal overflow.
3. Registered `<Cut />` in [`src/App.jsx`](file:///e:/burger/src/App.jsx).

---

## Complete Build & Quality Verification Summary Matrix

| Stage | Section Name | Key Files | Compilation (`npm run build`) | Browser Visual QA Status |
| :--- | :--- | :--- | :--- | :--- |
| **Stage 1** | **BUILD** | `ScrollStage.jsx`, `ScrollStage.css` | `✓ Passed` | **PASSED**: 200-frame hero canvas flip-book scrubbing verified. |
| **Stage 2** | **LINE-UP** | `LineUp.jsx`, `LineUp.css` | `✓ Passed` | **PASSED**: 3D tilt menu cards & staggered reveal verified. |
| **Stage 3** | **THE STACK** | `TheStack.jsx`, `TheStack.css` | `✓ Passed` | **PASSED**: Floating anatomical layers, 0 cut-lines, reverse scrub verified. |
| **Stage 4** | **SEAR** | `Sear.jsx`, `Sear.css` | `✓ Passed` | **PASSED**: Thermometer 0°C->260°C & volumetric fluid fire simulation verified. |
| **Stage 5** | **CRAFT** | `Craft.jsx`, `Craft.css` | `✓ Passed` | **PASSED**: Real 3D hero burger, dynamic gap collapse, 0 background boxes, order toast modal verified. |
| **Stage 6** | **CUT** | `Cut.jsx`, `Cut.css` | `✓ Passed (14.32s)` | **PASSED**: 7-panel horizontal scroll scrub, 0 background boxes, live progress indicator, mobile touch snap verified. |
