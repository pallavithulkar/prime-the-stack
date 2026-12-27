import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Sear.css';

gsap.registerPlugin(ScrollTrigger);

const TICKS = [
  { temp: 0, label: '0°C', angle: 135 },
  { temp: 50, label: '50°C', angle: 186.9 },
  { temp: 100, label: '100°C', angle: 238.8 },
  { temp: 150, label: '150°C', angle: 290.7 },
  { temp: 200, label: '200°C', angle: 342.7 },
  { temp: 250, label: '250°C', angle: 394.6 },
  { temp: 260, label: '260°C', angle: 405 }
];

// ─── Flame Configuration ────────────────────────────────────────────────────────
const MAX_PLANES = 60;      // Number of fire plume particles
const MAX_WISPS = 30;       // Rising smoke wisps
const MAX_EMBERS = 50;       // Micro-ember sparks

function createPlane(idx) {
  return {
    x: 0.1 + Math.random() * 0.8,
    y: 0.88 + Math.random() * 0.12,
    baseRadius: 14 + Math.random() * 22,
    maxRise: 55 + Math.random() * 85,
    riseSpeed: 0.004 + Math.random() * 0.006,
    seed: Math.random() * 200,
    life: Math.random(),
    maxLife: 0.5 + Math.random() * 0.5,
    layer: idx % 3, // 0=back, 1=mid, 2=front — determines color warmth
  };
}

function createWisp() {
  return {
    x: 0.15 + Math.random() * 0.7,
    y: 0.3 + Math.random() * 0.5,
    size: 18 + Math.random() * 35,
    riseSpeed: 0.0015 + Math.random() * 0.0025,
    driftX: (Math.random() - 0.5) * 0.0006,
    seed: Math.random() * 100,
    life: Math.random(),
    maxLife: 0.4 + Math.random() * 0.6,
  };
}

function createEmber() {
  return {
    x: 0.12 + Math.random() * 0.76,
    y: 0.5 + Math.random() * 0.45,
    vx: (Math.random() - 0.5) * 0.003,
    vy: 0.003 + Math.random() * 0.006,
    size: 0.8 + Math.random() * 2.2,
    alpha: 0.5 + Math.random() * 0.5,
    life: Math.random(),
    maxLife: 0.6 + Math.random() * 0.4,
  };
}

// ─── Render Helpers ────────────────────────────────────────────────────────────
function drawPlanes(ctx, planes, width, height, p, time) {
  const baseY = height - 14;
  const active = Math.floor(MAX_PLANES * Math.min(p * 1.15, 1));

  for (let i = 0; i < active; i++) {
    const pl = planes[i];
    pl.life += pl.riseSpeed * (0.65 + p * 0.75);

    if (pl.life >= pl.maxLife) {
      planes[i] = createPlane(i);
      continue;
    }

    const lp = pl.life / pl.maxLife; // 0..1 rising arc
    const normX = (pl.x - 0.1) / 0.8;
    // Concave arc — plume base arcs along the bottom
    const arcLift = Math.sin(normX * Math.PI) * 18;
    // Organic turbulence sway
    const sway = Math.sin(time * 2.4 + pl.seed) * 12 * p +
                 Math.cos(time * 1.6 + pl.seed * 1.8) * 7 * p;
    const px = pl.x * width + sway * lp;
    const rise = pl.maxRise * p * Math.sin(lp * Math.PI);
    const py = baseY - arcLift - rise;

    const cr = pl.baseRadius * (0.35 + p * 0.65) * (1 - lp * 0.28);
    if (cr < 1.5 || py < height * 0.08) continue;

    const alpha = Math.sin(lp * Math.PI) * p;
    const g = ctx.createRadialGradient(px, py, 0, px, py, cr);

    // Three-layer warmth based on layer depth: back=cold red, mid=orange, front=bright yellow
    if (pl.layer === 0) {
      g.addColorStop(0,   `rgba(255, 110, 0,  ${0.8  * alpha})`);
      g.addColorStop(0.35,`rgba(200, 45, 0,  ${0.6  * alpha})`);
      g.addColorStop(0.7, `rgba(140, 10, 0,  ${0.25 * alpha})`);
    } else if (pl.layer === 1) {
      g.addColorStop(0,   `rgba(255, 200, 40, ${0.9  * alpha})`);
      g.addColorStop(0.3, `rgba(255, 140, 10, ${0.75 * alpha})`);
      g.addColorStop(0.6, `rgba(220, 65, 5,  ${0.45 * alpha})`);
      g.addColorStop(1,   `rgba(0, 0, 0, 0)`);
    } else {
      g.addColorStop(0,   `rgba(255, 252, 220, ${0.95 * alpha})`);
      g.addColorStop(0.2, `rgba(255, 210, 80, ${0.85 * alpha})`);
      g.addColorStop(0.5, `rgba(255, 130, 15, ${0.55 * alpha})`);
      g.addColorStop(0.85,`rgba(180, 30, 0,  ${0.15 * alpha})`);
      g.addColorStop(1,   `rgba(0, 0, 0, 0)`);
    }

    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, cr, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWisps(ctx, wisps, width, height, p, time) {
  const active = Math.floor(MAX_WISPS * Math.min(p * 0.7, 1));
  if (active === 0) return;

  for (let i = 0; i < active; i++) {
    const w = wisps[i];
    w.life += 0.003 + p * 0.003;

    if (w.life >= w.maxLife) {
      wisps[i] = createWisp();
      continue;
    }

    w.y -= w.riseSpeed;
    w.x += w.driftX + Math.sin(time * 0.8 + w.seed) * 0.0005;
    if (w.y < 0.05) {
      wisps[i] = createWisp();
      continue;
    }

    const lp = w.life / w.maxLife;
    // Fade in at bottom, fade out at top
    const alpha = Math.sin(lp * Math.PI) * 0.18 * p;

    const wx = w.x * width;
    const wy = w.y * height;
    const wr = w.size * (0.5 + lp * 0.5);

    const g = ctx.createRadialGradient(wx, wy, 0, wx, wy, wr);
    g.addColorStop(0,   `rgba(80, 60, 50, ${alpha})`);
    g.addColorStop(0.5, `rgba(50, 35, 30, ${alpha * 0.6})`);
    g.addColorStop(1,   `rgba(0, 0, 0, 0)`);

    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(wx, wy, wr, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawEmbers(ctx, embers, width, height, p, time) {
  const active = Math.floor(MAX_EMBERS * Math.min(p * 1.2, 1));
  if (p < 0.05 || active === 0) return;

  for (let i = 0; i < active; i++) {
    const e = embers[i];
    e.life += 0.012;

    if (e.life >= e.maxLife) {
      embers[i] = createEmber();
      continue;
    }

    e.x += e.vx + Math.sin(time * 2.2 + i) * 0.001;
    e.y -= e.vy;

    if (e.y < 0.02 || e.x < 0.05 || e.x > 0.95) {
      embers[i] = createEmber();
      continue;
    }

    const lp = e.life / e.maxLife;
    const a = e.alpha * Math.sin(lp * Math.PI) * p;
    const ex = e.x * width;
    const ey = e.y * height;
    const es = e.size * (0.6 + p * 0.4);

    // Color: white-hot → yellow → orange → red as ember cools (larger lp = older = cooler)
    const t = lp;
    let color;
    if (t < 0.2) {
      color = `rgba(255, 250, 220, ${a})`;
    } else if (t < 0.5) {
      color = `rgba(255, 210, 60, ${a})`;
    } else if (t < 0.75) {
      color = `rgba(255, 120, 0, ${a})`;
    } else {
      color = `rgba(220, 40, 0, ${a * 0.7})`;
    }

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(ex, ey, es, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHeatGlow(ctx, width, height, p) {
  // 1. Broad heat atmosphere — fills the lower half with warm radiance
  const bg = ctx.createRadialGradient(
    width * 0.5, height - 8, 5,
    width * 0.5, height - 8, width * 0.5 * p
  );
  bg.addColorStop(0,    `rgba(255, 80, 0,  ${0.9  * p})`);
  bg.addColorStop(0.25, `rgba(240, 50, 0,  ${0.6  * p})`);
  bg.addColorStop(0.55, `rgba(180, 25, 0,  ${0.3  * p})`);
  bg.addColorStop(1,    `rgba(0, 0, 0, 0)`);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // 2. Intense white-hot core at the base
  const baseY = height - 14;
  const coreG = ctx.createLinearGradient(width * 0.1, baseY, width * 0.9, baseY);
  coreG.addColorStop(0,    `rgba(255, 80, 0, 0)`);
  coreG.addColorStop(0.15, `rgba(255, 200, 80, ${0.8 * p})`);
  coreG.addColorStop(0.4,  `rgba(255, 252, 220, ${0.98 * p})`);
  coreG.addColorStop(0.6,  `rgba(255, 252, 220, ${0.98 * p})`);
  coreG.addColorStop(0.85, `rgba(255, 200, 80, ${0.8 * p})`);
  coreG.addColorStop(1,    `rgba(255, 80, 0, 0)`);
  ctx.fillStyle = coreG;
  ctx.fillRect(width * 0.08, baseY - 8, width * 0.84, 16);
}

function drawHeatWave(ctx, width, height, p, time) {
  if (p < 0.15) return;
  const baseY = height - 10;
  const intensity = (p - 0.15) / 0.85; // 0..1 from 15% onwards

  // Wavy heat distortion lines above the base
  ctx.save();
  ctx.globalAlpha = 0.12 * intensity * p;
  for (let w = 0; w < 3; w++) {
    const yOff = w * 12 + 4;
    ctx.beginPath();
    ctx.moveTo(width * 0.1, baseY - yOff);
    for (let x = 0.1; x <= 0.9; x += 0.01) {
      const y = baseY - yOff + Math.sin(x * 25 + time * 3 + w) * 3 * intensity;
      ctx.lineTo(x * width, y);
    }
    ctx.strokeStyle = `rgba(255, 150, 30, ${intensity})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.restore();
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function Sear() {
  const sectionRef = useRef(null);
  const tempReadoutRef = useRef(null);
  const progressArcRef = useRef(null);
  const glowRef = useRef(null);
  const stateRawRef = useRef(null);
  const stateSearingRef = useRef(null);
  const stateMaxRef = useRef(null);
  const flameCanvasRef = useRef(null);
  const flameProgressRef = useRef(0);
  const rafIdRef = useRef(null);
  const isRunningRef = useRef(false);

  // Stable particle arrays — created once, mutated in-place each frame
  const planesRef = useRef(Array.from({ length: MAX_PLANES }, (_, i) => createPlane(i)));
  const wispsRef = useRef(Array.from({ length: MAX_WISPS }, createWisp));
  const embersRef = useRef(Array.from({ length: MAX_EMBERS }, createEmber));
  const timeRef = useRef(0);
  const lastPRef = useRef(-1); // Track last p so we skip unnecessary renders
  const renderFrameRef = useRef(null);

  const R = 140;
  const arcLength = (2 * Math.PI * R * 270) / 360;

  // ── Canvas effect setup — one-time particle init + render loop ───────────────
  useEffect(() => {
    const renderFrame = () => {
      const canvas = flameCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (width === 0 || height === 0) return;

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      const p = flameProgressRef.current;

      // Skip if progress hasn't changed (avoids unnecessary GPU work)
      if (Math.abs(p - lastPRef.current) < 0.001 && p > 0) {
        rafIdRef.current = requestAnimationFrame(renderFrame);
        return;
      }
      lastPRef.current = p;

      timeRef.current += 0.022;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      if (p > 0.015) {
        ctx.globalCompositeOperation = 'source-over';

        // Layer order: heat glow → wisps (back) → planes (mid) → embers (front)
        drawHeatGlow(ctx, width, height, p);
        drawWisps(ctx, wispsRef.current, width, height, p, timeRef.current);

        ctx.globalCompositeOperation = 'screen';
        drawPlanes(ctx, planesRef.current, width, height, p, timeRef.current);
        drawEmbers(ctx, embersRef.current, width, height, p, timeRef.current);

        ctx.globalCompositeOperation = 'source-over';
        drawHeatWave(ctx, width, height, p, timeRef.current);
      } else {
        // No fire — always clear when cold
        ctx.clearRect(0, 0, width, height);
      }

      ctx.restore();
      rafIdRef.current = requestAnimationFrame(renderFrame);
    };

    renderFrameRef.current = renderFrame;
    // Kick off the render loop immediately
    rafIdRef.current = requestAnimationFrame(renderFrame);

    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
      flameProgressRef.current = 0;
      lastPRef.current = -1;
    };
  }, []);

  // ── Performance: Pause when offscreen / tab hidden ──────────────────────────
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const canvas = flameCanvasRef.current;
    if (!canvas) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isRunningRef.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          // Cancel pending RAF — stops rendering while not visible
          if (rafIdRef.current) {
            cancelAnimationFrame(rafIdRef.current);
            rafIdRef.current = null;
          }
        } else if (!rafIdRef.current && renderFrameRef.current) {
          // Resume when back in view
          rafIdRef.current = requestAnimationFrame(renderFrameRef.current);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) {
        if (rafIdRef.current) {
          cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = null;
        }
      } else if (!rafIdRef.current && isRunningRef.current && renderFrameRef.current) {
        rafIdRef.current = requestAnimationFrame(renderFrameRef.current);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // ── GSAP Scroll-driven temperature & arc animation ──────────────────────────
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Reduced motion: skip animation, show final "260°C / MAXIMUM FLAVOUR" state
      if (tempReadoutRef.current) tempReadoutRef.current.textContent = '260';
      if (progressArcRef.current) progressArcRef.current.style.strokeDashoffset = '0';
      if (stateMaxRef.current) stateMaxRef.current.style.opacity = '1';
      if (stateRawRef.current) stateRawRef.current.style.opacity = '0';
      if (stateSearingRef.current) stateSearingRef.current.style.opacity = '0';
      if (glowRef.current) { glowRef.current.style.opacity = '0.9'; glowRef.current.style.transform = 'scale(1.1)'; }
      flameProgressRef.current = 1.0;
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (self) => {
            const animP = Math.min(self.progress / 0.82, 1.0);
            flameProgressRef.current = animP;
            const currentTemp = Math.round(animP * 260);
            if (tempReadoutRef.current) {
              tempReadoutRef.current.textContent = currentTemp;
            }
          }
        }
      });

      tl.fromTo(
        progressArcRef.current,
        { strokeDashoffset: arcLength },
        { strokeDashoffset: 0, ease: 'none', duration: 0.82 },
        0
      );

      tl.fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 0.9, scale: 1.15, ease: 'none', duration: 0.82 },
        0
      );

      // RAW state (0–18%)
      tl.fromTo(stateRawRef.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: -10, duration: 0.18 },
        0.18
      );

      // SEARING state (22–52%)
      tl.fromTo(stateSearingRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.18 },
        0.22
      );
      tl.to(stateSearingRef.current,
        { opacity: 0, y: -10, duration: 0.18 },
        0.52
      );

      // MAXIMUM FLAVOUR state (58% → holds)
      tl.fromTo(stateMaxRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.18 },
        0.58
      );

      tl.to({}, { duration: 0.18 }, 0.82);
    }, sectionRef);

    return () => ctx.revert();
  }, [arcLength]);

  // ─── SVG tick helper ────────────────────────────────────────────────────────
  const getTickCoords = (angleDeg, radius, length = 10) => {
    const rad = (angleDeg * Math.PI) / 180;
    const x1 = 200 + radius * Math.cos(rad);
    const y1 = 200 + radius * Math.sin(rad);
    const x2 = 200 + (radius - length) * Math.cos(rad);
    const y2 = 200 + (radius - length) * Math.sin(rad);
    const lx = 200 + (radius + 22) * Math.cos(rad);
    const ly = 200 + (radius + 22) * Math.sin(rad);
    return { x1, y1, x2, y2, lx, ly };
  };

  return (
    <section className="sear-section" ref={sectionRef} id="sear" aria-label="Sear — temperature gauge section">
      <div className="sear-container">
        {/* Header */}
        <div className="sear-header">
          <span className="sear-eyebrow">SEAR</span>
          <h2 className="sear-title">THE HEAT IS ON</h2>
          <p className="sear-subtitle">THE PERFECT SEAR STARTS AT 260°C</p>
        </div>

        {/* Thermometer Gauge Container */}
        <div className="sear-gauge-wrap" aria-hidden="true">
          {/* Localized Fire Heat Glow */}
          <div className="sear-heat-glow" ref={glowRef} />

          {/* Volumetric Fire Canvas */}
          <canvas ref={flameCanvasRef} className="sear-flame-canvas" />

          {/* SVG Gauge */}
          <svg
            className="sear-svg"
            viewBox="0 0 400 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="amberFireGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#ff4500" />
              </linearGradient>
            </defs>

            {/* Background Outer Ring */}
            <circle
              cx="200" cy="200" r="154"
              stroke="#18181b" strokeWidth="2"
              fill="none"
            />

            {/* Background Track Arc (270deg) */}
            <path
              d="M 101.005 298.995 A 140 140 0 1 1 298.995 298.995"
              stroke="#27272a" strokeWidth="12"
              strokeLinecap="round" fill="none"
            />

            {/* Animated Progress Arc */}
            <path
              ref={progressArcRef}
              d="M 101.005 298.995 A 140 140 0 1 1 298.995 298.995"
              stroke="url(#amberFireGradient)"
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
              style={{
                strokeDasharray: `${arcLength} ${2 * Math.PI * R}`,
                strokeDashoffset: arcLength
              }}
            />

            {/* Inner Ring Accent */}
            <circle
              cx="200" cy="200" r="115"
              stroke="#27272a" strokeWidth="1"
              strokeDasharray="4 4" fill="none"
            />

            {/* Tick Marks & Labels */}
            {TICKS.map((t) => {
              const { x1, y1, x2, y2, lx, ly } = getTickCoords(t.angle, 140, 10);
              const isHot = t.temp >= 200;
              return (
                <g key={t.temp} className="sear-tick-group">
                  <line x1={x1} y1={y1} x2={x2} y2={y2}
                    stroke={isHot ? '#ef4444' : '#52525b'}
                    strokeWidth={isHot ? 3 : 2}
                  />
                  <text
                    x={lx} y={ly + 4}
                    fill={isHot ? '#ef4444' : '#71717a'}
                    fontSize="11"
                    fontWeight={isHot ? '800' : '600'}
                    textAnchor="middle"
                    className="tick-text"
                  >
                    {t.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Center Temperature Readout */}
          <div className="sear-center-readout">
            <div className="sear-number-wrap">
              <span className="sear-number" ref={tempReadoutRef} aria-live="polite" aria-atomic="true">
                0
              </span>
              <span className="sear-unit">°C</span>
            </div>

            {/* Copy State Messages */}
            <div className="sear-state-container">
              <span className="sear-state raw" ref={stateRawRef}>RAW</span>
              <span className="sear-state searing" ref={stateSearingRef}>SEARING</span>
              <span className="sear-state max-flavour" ref={stateMaxRef}>MAXIMUM FLAVOUR</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
