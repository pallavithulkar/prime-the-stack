import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './TheStack.css';

gsap.registerPlugin(ScrollTrigger);

const LAYERS = [
  {
    id: 'bun',
    name: 'BRIOCHE BUN',
    desc: 'Golden butter crown',
    image: '/images/15_ingredient_brioche-bun.webp.png?v=2',
    stackOrder: 4,
  },
  {
    id: 'mayo',
    name: 'TRUFFLE MAYO',
    desc: 'Perigord black',
    image: '/images/11_ingredient_truffle-mayo.webp.png?v=2',
    stackOrder: 3,
  },
  {
    id: 'cheddar',
    name: 'AGED CHEDDAR',
    desc: '12 months cave-aged',
    image: '/images/09_ingredient_aged-cheddar.webp.png?v=2',
    stackOrder: 2,
  },
  {
    id: 'patty',
    name: 'WAGYU PATTY',
    desc: '100% A5 Japanese',
    image: '/images/08_ingredient_wagyu-patty.webp.png?v=2',
    stackOrder: 1,
  },
];

export default function TheStack() {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const layerRefs = useRef([]);
  const labelRefs = useRef([]);
  const headerRef = useRef(null);
  const progressRef = useRef(null);

  const setLayerRef = (el) => {
    if (el && !layerRefs.current.includes(el)) {
      layerRefs.current.push(el);
    }
  };

  const setLabelRef = (el) => {
    if (el && !labelRefs.current.includes(el)) {
      labelRefs.current.push(el);
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      // Show all layers in final position
      layerRefs.current.forEach((layer) => {
        if (layer) {
          layer.style.transform = 'translateY(0) scale(1)';
          layer.style.opacity = '1';
        }
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Initial state: all layers stacked at center (collapsed)
      gsap.set(layerRefs.current, {
        y: 0,
        scale: 0.85,
        opacity: 0.8,
      });

      gsap.set(labelRefs.current, {
        opacity: 0,
        y: 10,
      });

      gsap.set(headerRef.current, {
        opacity: 0,
        y: -20,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
          onUpdate: (self) => {
            // Update progress indicator
            if (progressRef.current) {
              progressRef.current.textContent = Math.round(self.progress * 100) + '%';
            }
          },
        },
      });

      // Phase 1 (0-25%): Header reveal
      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.15,
        ease: 'power2.out',
      }, 0);

      // Phase 2 (15-50%): Layers explode outward
      // Bun goes up
      tl.to(layerRefs.current[0], {
        y: -180,
        scale: 1.1,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      }, 0.15);

      // Mayo spreads slightly
      tl.to(layerRefs.current[1], {
        y: -60,
        scale: 1.05,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      }, 0.2);

      // Cheddar spreads
      tl.to(layerRefs.current[2], {
        y: 60,
        scale: 1.05,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      }, 0.25);

      // Patty goes down
      tl.to(layerRefs.current[3], {
        y: 180,
        scale: 1.1,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      }, 0.3);

      // Phase 3 (45-70%): Labels fade in during explosion hold
      tl.to(labelRefs.current, {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.2,
        ease: 'power2.out',
      }, 0.45);

      // Phase 4 (65-90%): Layers reassemble back to center
      tl.to(layerRefs.current, {
        y: 0,
        scale: 0.95,
        opacity: 1,
        stagger: 0.06,
        duration: 0.25,
        ease: 'power2.inOut',
      }, 0.65);

      // Labels fade out during reassembly
      tl.to(labelRefs.current, {
        opacity: 0,
        y: -10,
        stagger: 0.04,
        duration: 0.15,
        ease: 'power2.in',
      }, 0.65);

      // Phase 5 (85-100%): Final hold with header fade
      tl.to(headerRef.current, {
        opacity: 0.3,
        duration: 0.15,
      }, 0.85);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="the-stack-section" ref={sectionRef} id="stack">
      <div className="the-stack-sticky" ref={stickyRef}>
        {/* Ambient Background Glow */}
        <div className="the-stack-ambient" />

        {/* Smoke Haze */}
        <div className="the-stack-haze">
          <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="250" cy="250" r="200" fill="url(#stackHazeGrad)" opacity="0.12" />
            <defs>
              <radialGradient id="stackHazeGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
                <stop offset="60%" stopColor="#d97706" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Editorial Header */}
        <div className="the-stack-header" ref={headerRef}>
          <span className="the-stack-eyebrow">03 — THE STACK</span>
          <h2 className="the-stack-title">ANATOMY</h2>
          <p className="the-stack-subtitle">THE LAYERS THAT MATTER</p>
        </div>

        {/* Progress Indicator */}
        <div className="the-stack-progress">
          <span ref={progressRef}>0%</span>
        </div>

        {/* Layer Container */}
        <div className="the-stack-layers">
          {LAYERS.map((layer) => (
            <div
              key={layer.id}
              ref={setLayerRef}
              className={`the-stack-layer ${layer.id}`}
            >
              <div className="layer-crop-container">
                <img
                  src={layer.image}
                  alt={layer.name}
                  className="layer-image"
                  loading="eager"
                  draggable="false"
                />
              </div>
              <div
                ref={setLabelRef}
                className="layer-label"
              >
                <span className="layer-name">{layer.name}</span>
                <span className="layer-desc">{layer.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Ember Particles */}
        <div className="the-stack-ember ember-1" />
        <div className="the-stack-ember ember-2" />
        <div className="the-stack-ember ember-3" />
      </div>
    </section>
  );
}
