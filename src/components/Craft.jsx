import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useOrder } from '../context/OrderContext';
import './Craft.css';

gsap.registerPlugin(ScrollTrigger);

const INGREDIENTS = [
  { id: 'bun', name: 'BRIOCHE BUN', subtitle: 'GOLDEN CROWN', price: 4, image: '/images/15_ingredient_brioche-bun.webp.png?v=2' },
  { id: 'patty', name: 'WAGYU PATTY', subtitle: '100% A5', price: 12, image: '/images/08_ingredient_wagyu-patty.webp.png?v=2' },
  { id: 'cheddar', name: 'AGED CHEDDAR', subtitle: '12 MONTHS', price: 5, image: '/images/09_ingredient_aged-cheddar.webp.png?v=2' },
  { id: 'bacon', name: 'SMOKED BACON', subtitle: 'APPLEWOOD', price: 6, image: '/images/10_ingredient_smoked-bacon.webp.png?v=2' },
  { id: 'mayo', name: 'TRUFFLE MAYO', subtitle: 'PERIGORD', price: 4, image: '/images/11_ingredient_truffle-mayo.webp.png?v=2' },
  { id: 'pickle', name: 'DILL PICKLE', subtitle: 'HOUSE BRINE', price: 3, image: '/images/14_ingredient_house-pickle.webp.png?v=2' },
  { id: 'onion', name: 'CARAMEL ONION', subtitle: 'SLOW COOKED', price: 3, image: '/images/13_ingredient_caramelised-onion.webp.png?v=2' }
];

const DEFAULT_ACTIVE = ['bun', 'patty', 'cheddar', 'bacon', 'mayo', 'pickle', 'onion'];

const BASE_PRICE = 6;

// Visual order of stack (top to bottom)
const STACK_ORDER = ['bun', 'onion', 'mayo', 'pickle', 'bacon', 'cheddar', 'patty'];

export default function Craft() {
  const [activeIds, setActiveIds] = useState(DEFAULT_ACTIVE);
  const { orderCustomBurger } = useOrder();

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const stackContainerRef = useRef(null);
  const controlsRef = useRef(null);
  const buttonsRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      tl.fromTo(
        headerRef.current,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
      );

      tl.fromTo(
        stackContainerRef.current,
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.5'
      );

      const items = controlsRef.current?.querySelectorAll('.craft-control-btn');
      if (items && items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 20, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: 'back.out(1.3)'
          },
          '-=0.6'
        );
      }

      if (buttonsRef.current) {
        tl.fromTo(
          buttonsRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.3'
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleIngredient = (id) => {
    setActiveIds((prev) => {
      if (prev.includes(id)) {
        // Animate layer out
        const layerEl = document.querySelector(`.craft-stack-layer.${id}:not(.bun-bottom)`);
        if (layerEl) {
          gsap.to(layerEl, {
            opacity: 0,
            y: -30,
            scale: 0.6,
            duration: 0.35,
            ease: 'power2.in',
            onComplete: () => {
              // After animation, layer is filtered out via state
            },
          });
        }
        return prev.filter((item) => item !== id);
      } else {
        const next = [...prev, id];
        // Animate the new layer in - requestAnimationFrame ensures the DOM
        // has the new layer before we run the entrance tween (after state commit).
        requestAnimationFrame(() => {
          const newLayer = document.querySelector(`.craft-stack-layer.${id}:not(.bun-bottom)`);
          if (newLayer) {
            gsap.fromTo(
              newLayer,
              { opacity: 0, y: -40, scale: 0.7 },
              { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }
            );
          }
        });
        return next;
      }
    });
  };

  const removeIngredient = (id) => {
    const layerEl = document.querySelector(`.craft-stack-layer.${id}:not(.bun-bottom)`);
    if (layerEl) {
      gsap.to(layerEl, {
        opacity: 0,
        y: -30,
        scale: 0.6,
        duration: 0.35,
        ease: 'power2.in',
        onComplete: () => {
          setActiveIds((prev) => prev.filter((item) => item !== id));
        },
      });
    } else {
      setActiveIds((prev) => prev.filter((item) => item !== id));
    }
  };

  const handleReset = () => {
    setActiveIds(DEFAULT_ACTIVE);
  };

  const handleOrder = () => {
    if (activeIds.length === 0) return;
    orderCustomBurger(activeIds);
  };

  // Compute final stack: bun always at top, patty always at bottom, others in between
  const visibleStack = STACK_ORDER.filter((id) => activeIds.includes(id));

  // Calculate total price
  const totalPrice = activeIds.reduce((sum, id) => {
    const ingredient = INGREDIENTS.find((i) => i.id === id);
    return sum + (ingredient?.price || 0);
  }, BASE_PRICE);

  return (
    <section className="craft-section" ref={sectionRef} id="craft">
      <div className="craft-container">
        {/* LEFT COLUMN: Editorial Typography */}
        <div className="craft-editorial-left" ref={headerRef}>
          <span className="craft-eyebrow">05 — CRAFT</span>
          <h2 className="craft-title">
            BUILD YOUR<br />
            STACK
          </h2>
          <p className="craft-subtitle">CHOOSE YOUR INGREDIENTS</p>
          <span className="craft-tagline">PICK. STACK. MAKE IT YOURS.</span>
        </div>

        {/* CENTER COLUMN: Stacked Burger Window */}
        <div className="craft-burger-stage" ref={stackContainerRef}>
          <div className="craft-ambient-glow" />

          <div className="craft-smoke-haze">
            <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="250" cy="250" r="200" fill="url(#smokeGrad)" opacity="0.15" />
              <defs>
                <radialGradient id="smokeGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
                  <stop offset="60%" stopColor="#d97706" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>
          </div>

          <div className="craft-ember ember-1" />
          <div className="craft-ember ember-2" />
          <div className="craft-ember ember-3" />

          {/* Burger Stack Window */}
          <div className="craft-stack-window">
            <div className="craft-stack-window-header">
              <div className="stack-window-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="stack-window-label">YOUR STACK · {visibleStack.length} LAYERS</span>
              <span className="stack-window-price">${totalPrice}</span>
            </div>

            <div className="craft-stack-flex">
              {visibleStack.length === 0 ? (
                <div className="stack-empty-state">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                  </svg>
                  <p>Add ingredients from the panel to build your stack</p>
                </div>
              ) : (
                visibleStack.map((id) => {
                  const ingredient = INGREDIENTS.find((i) => i.id === id);
                  if (!ingredient) return null;
                  const isTopBun = id === 'bun' && visibleStack[0] === 'bun';
                  const isPatty = id === 'patty';
                  return (
                    <div
                      key={id}
                      className={`craft-stack-layer ${id} ${isTopBun ? 'top-bun' : ''} ${isPatty ? 'patty' : ''}`}
                    >
                      <div className="layer-crop-container">
                        <img
                          src={ingredient.image}
                          alt={ingredient.name}
                          className={`craft-layer-img ${id}-img`}
                          draggable="false"
                        />
                      </div>
                      <button
                        type="button"
                        className="layer-remove-btn"
                        onClick={() => removeIngredient(id)}
                        aria-label={`Remove ${ingredient.name}`}
                        title={`Remove ${ingredient.name}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                      <span className="layer-name-tag">{ingredient.name}</span>
                    </div>
                  );
                })
              )}

              {/* Bottom bun - always present when stack has items */}
              {visibleStack.length > 0 && (
                <div className="craft-stack-layer bun-bottom">
                  <div className="layer-crop-container">
                    <img
                      src="/images/15_ingredient_brioche-bun.webp.png?v=2"
                      alt="Bun Bottom"
                      className="craft-layer-img bun-bottom-img"
                      draggable="false"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="craft-stack-window-footer">
              <div className="stack-stat">
                <span className="stat-label">LAYERS</span>
                <span className="stat-value">{visibleStack.length}</span>
              </div>
              <div className="stack-stat">
                <span className="stat-label">PRICE</span>
                <span className="stat-value text-gradient">${totalPrice}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Ingredient Selector */}
        <div className="craft-controls-right">
          <div className="craft-controls-container" ref={controlsRef}>
            <div className="craft-controls-header">
              <span className="controls-eyebrow">INGREDIENT PANEL</span>
              <span className="controls-counter">{activeIds.length} / {INGREDIENTS.length}</span>
            </div>
            <div className="craft-controls-row">
              {INGREDIENTS.map((item) => {
                const isActive = activeIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`craft-control-btn ${isActive ? 'selected' : 'unselected'}`}
                    onClick={() => toggleIngredient(item.id)}
                    aria-pressed={isActive}
                  >
                    <div className="control-img-wrap">
                      <img src={item.image} alt={item.name} className="control-img" />
                      {isActive && <div className="control-active-glow" />}
                      {isActive && (
                        <div className="control-check" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <span className="control-name">{item.name}</span>
                    <span className="control-sub">{item.subtitle} · +${item.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="craft-actions" ref={buttonsRef}>
            <button type="button" className="craft-btn btn-reset" onClick={handleReset}>
              RESET
            </button>
            <button
              type="button"
              className="craft-btn btn-order"
              onClick={handleOrder}
              disabled={activeIds.length === 0}
            >
              ORDER NOW · ${totalPrice}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
