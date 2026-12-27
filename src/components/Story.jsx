import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useOrder } from '../context/OrderContext';
import './Story.css';

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const { setIsCartOpen, setActiveTab } = useOrder();

  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const labelRef = useRef(null);
  const wordmarkRef = useRef(null);
  const headlineRef = useRef(null);
  const dividerRef = useRef(null);
  const manifestoRef = useRef(null);
  const ctaRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }
      );

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.5'
      );

      tl.fromTo(
        wordmarkRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.5'
      );

      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('span');
        tl.fromTo(
          lines,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
          '-=0.6'
        );
      }

      if (dividerRef.current) {
        tl.fromTo(
          dividerRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.8, ease: 'power2.inOut' },
          '-=0.4'
        );
      }

      if (manifestoRef.current) {
        const pLines = manifestoRef.current.querySelectorAll('p');
        tl.fromTo(
          pLines,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out' },
          '-=0.5'
        );
      }

      tl.fromTo(
        heroRef.current,
        { opacity: 0, scale: 0.94, y: 25 },
        { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power3.out' },
        '-=1.0'
      );

      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.4'
      );

      gsap.to('.story-hero-img', {
        scale: 1.015,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Connected directly to OrderContext for Order & Contact Drawer!
  const handleCtaClick = () => {
    setActiveTab('contact');
    setIsCartOpen(true);
  };

  return (
    <section ref={sectionRef} className="story-section" id="story">
      <div className="story-container">
        {/* LEFT COLUMN: Editorial Purpose & Manifesto */}
        <div className="story-editorial-left">
          <span className="story-eyebrow" ref={eyebrowRef}>07 — STORY</span>
          <span className="story-label" ref={labelRef}>OUR PURPOSE</span>
          <h1 className="story-wordmark" ref={wordmarkRef}>PRIME</h1>

          <h2 className="story-headline" ref={headlineRef}>
            <span>BUILT FOR THE</span>
            <span>ONES WHO NOTICE</span>
            <span>THE DIFFERENCE.</span>
          </h2>

          <div className="story-divider" ref={dividerRef} />

          <div className="story-manifesto" ref={manifestoRef}>
            <p>We use 100% Wagyu.</p>
            <p>Aged cheddar.</p>
            <p>House-made everything.</p>
            <p>No shortcuts.</p>
            <p>Just obsession.</p>
          </div>

          <div className="story-cta-wrap" ref={ctaRef}>
            <button
              type="button"
              className="story-cta-btn"
              onClick={handleCtaClick}
            >
              CONTACT / ORDER
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Final Hero Burger Artwork */}
        <div className="story-hero-stage" ref={heroRef}>
          <div className="story-ambient-glow" />

          <div className="story-smoke-haze">
            <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="250" cy="250" r="220" fill="url(#storySmokeGrad)" opacity="0.12" />
              <defs>
                <radialGradient id="storySmokeGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                  <stop offset="60%" stopColor="#d97706" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>
          </div>

          <div className="story-ember ember-1" />
          <div className="story-ember ember-2" />
          <div className="story-ember ember-3" />

          <div className="story-crop-container">
            <img
              src="/images/07_hero_the-prime.webp.png?v=2"
              alt="PRIME Signature Wagyu Burger"
              className="story-hero-img"
              loading="lazy"
              draggable="false"
            />
          </div>
        </div>
      </div>

      {/* Minimal Final Footer */}
      <footer className="story-footer">
        <div className="footer-left">
          <span className="footer-brand">PRIME</span>
          <span className="footer-copy">© 2026 PRIME · THE STACK</span>
        </div>
        <div className="footer-nav">
          <a href="#stack">MENU</a>
          <a href="#craft">ORDER</a>
          <a href="#story">CONTACT</a>
        </div>
      </footer>
    </section>
  );
}
