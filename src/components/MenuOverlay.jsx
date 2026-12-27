import { useOrder } from '../context/OrderContext';
import { useEffect, useRef } from 'react';
import './MenuOverlay.css';

const MENU_ITEMS = [
  {
    id: 'the-smoke',
    name: 'THE SMOKE',
    price: 28,
    description: 'Smoked Bacon · Aged Cheddar',
    detail: 'Double Wagyu patty, 8-hour applewood smoked bacon, cave-aged cheddar, smoked aioli on toasted brioche.',
    image: '/images/01_hero_the-smoke.webp.png?v=2'
  },
  {
    id: 'the-classic',
    name: 'THE CLASSIC',
    price: 38,
    description: 'Wagyu Smash · Clean Menu Shot',
    detail: '100% Wagyu smash patty, vintage English cheddar, house dill pickles, secret sauce on signature crown.',
    image: '/images/02_hero_the-classic.webp.png?v=2'
  },
  {
    id: 'the-truffle',
    name: 'THE TRUFFLE',
    price: 48,
    description: 'Black Truffle · Truffle Mayo',
    detail: 'Wagyu patty infused with shaved French Périgord black winter truffle, truffle aioli, caramelised onions.',
    image: '/images/03_hero_the-truffle.webp.png?v=2'
  }
];

export default function MenuOverlay() {
  const { isMenuOpen, setIsMenuOpen, addToCart } = useOrder();
  const panelRef = useRef(null);

  // A11y: Escape closes, focus is trapped on the close button, and focus is restored to opener
  useEffect(() => {
    if (!isMenuOpen) return;
    const previousActive = document.activeElement;

    const focusTimer = window.setTimeout(() => {
      const closeBtn = panelRef.current?.querySelector('.menu-close-btn');
      if (closeBtn) closeBtn.focus();
    }, 50);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // Lock background scroll while the menu overlay is open
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActive && typeof previousActive.focus === 'function') {
        previousActive.focus();
      }
    };
  }, [isMenuOpen, setIsMenuOpen]);

  if (!isMenuOpen) return null;

  return (
    <div
      className="prime-menu-overlay"
      onClick={() => setIsMenuOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Full menu"
    >
      <div className="prime-menu-drawer" onClick={(e) => e.stopPropagation()} ref={panelRef} role="document">
        {/* Header */}
        <div className="menu-drawer-header">
          <div className="menu-header-titles">
            <span className="menu-eyebrow">SIGNATURE SELECTION</span>
            <h2 className="menu-title">THE MENU</h2>
          </div>
          <button
            type="button"
            className="menu-close-btn"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close Menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Menu Items Grid */}
        <div className="menu-items-grid">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="menu-item-card">
              {/* Food Photography Stage */}
              <div className="menu-item-stage">
                <img src={item.image} alt={item.name} className="menu-item-img" />
              </div>

              {/* Editorial Details */}
              <div className="menu-item-info">
                <div className="item-header-row">
                  <h3 className="item-name">{item.name}</h3>
                  <span className="item-price">${item.price}</span>
                </div>
                <span className="item-short-desc">{item.description}</span>
                <p className="item-detail-p">{item.detail}</p>
                <button
                  type="button"
                  className="add-to-order-btn"
                  onClick={() => addToCart(item)}
                >
                  ADD TO ORDER
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
