import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useOrder } from '../context/OrderContext';
import './LineUp.css';

gsap.registerPlugin(ScrollTrigger);

const BURGERS = [
  {
    id: 'smoke',
    name: 'THE SMOKE',
    price: '$28',
    ingredients: 'Smoked Bacon · Aged Cheddar',
    image: '/images/01_hero_the-smoke.webp.png',
    tag: 'Smoked'
  },
  {
    id: 'classic',
    name: 'THE CLASSIC',
    price: '$38',
    ingredients: 'Wagyu Smash · Clean Menu Shot',
    image: '/images/02_hero_the-classic.webp.png',
    isSignature: true,
    tag: 'Signature Selection'
  },
  {
    id: 'truffle',
    name: 'THE TRUFFLE',
    price: '$48',
    ingredients: 'Black Truffle · Truffle Mayo',
    image: '/images/03_hero_the-truffle.webp.png',
    tag: 'Reserve'
  }
];

export default function LineUp() {
  const { addToCart, setIsCartOpen } = useOrder();
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);

  cardRefs.current = [];

  const addToCardRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Cards staggered reveal
      gsap.fromTo(
        cardRefs.current,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 3D Tilt handlers on desktop pointer move
  const handleMouseMove = (e, index) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (index) => {
    const card = cardRefs.current[index];
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  const handleAddToOrder = (burger, e) => {
    e.stopPropagation();
    addToCart({
      id: burger.id,
      name: burger.name,
      price: parseFloat(burger.price.replace(/[^\d.]/g, '')) || 0,
      image: burger.image,
    });
    setIsCartOpen(true);
  };

  const handleImageError = (e, burgerName) => {
    // Graceful fallback: show a styled placeholder div instead of broken image
    const wrapper = e.target.closest('.card-image-wrapper');
    if (wrapper && !wrapper.querySelector('.img-fallback')) {
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.setAttribute('aria-label', `${burgerName} image unavailable`);
      fallback.textContent = burgerName.charAt(0);
      wrapper.appendChild(fallback);
    }
    e.target.style.display = 'none';
  };

  return (
    <section className="lineup-section" ref={sectionRef} id="lineup">
      <div className="lineup-container">
        {/* Header */}
        <div className="lineup-header" ref={headerRef}>
          <span className="lineup-eyebrow">01 — LINE-UP</span>
          <h2 className="lineup-title">CHOOSE YOUR STACK</h2>
          <div className="lineup-divider" />
        </div>

        {/* Cards Grid */}
        <div className="lineup-grid">
          {BURGERS.map((burger, idx) => (
            <div
              key={burger.id}
              ref={addToCardRefs}
              className={`lineup-card ${burger.isSignature ? 'signature' : ''}`}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
            >
              {/* Subtle background glow */}
              <div className="card-ambient-glow" />

              {/* Tag / Badge */}
              <div className="card-badge">
                <span>{burger.tag}</span>
              </div>

              {/* Image Container */}
              <div className="card-image-wrapper">
                <img
                  src={burger.image}
                  alt={burger.name}
                  className="card-image"
                  loading="lazy"
                  draggable="false"
                  onError={(e) => handleImageError(e, burger.name)}
                />
              </div>

              {/* Content */}
              <div className="card-content">
                <div className="card-header-row">
                  <h3 className="card-title">{burger.name}</h3>
                  <span className="card-price">{burger.price}</span>
                </div>
                <p className="card-ingredients">{burger.ingredients}</p>
                <button
                  type="button"
                  className="lineup-add-btn"
                  onClick={(e) => handleAddToOrder(burger, e)}
                  aria-label={`Add ${burger.name} to order`}
                >
                  ADD TO ORDER
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
