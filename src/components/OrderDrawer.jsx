import { useOrder } from '../context/OrderContext';
import { useEffect, useRef } from 'react';
import './OrderDrawer.css';

// RESTAURANT CONTACT INFORMATION PLACEHOLDERS (Replaceable in production)
const RESTAURANT_CONTACT = {
  phone: '+1 (800) 555-PRIME',
  email: 'concierge@primestack.com',
  address: '742 Evergreen Terrace, New York, NY 10001',
  hours: 'Mon – Sun: 12:00 PM – 11:00 PM'
};

export default function OrderDrawer() {
  const {
    cart,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    activeTab,
    setActiveTab,
    updateQuantity,
    removeFromCart,
    placeOrder,
    confirmationOrder,
    clearConfirmation
  } = useOrder();

  // A11y: close drawer with Escape key + restore focus to the trigger (order button) on close
  const panelRef = useRef(null);
  const previousActiveElementRef = useRef(null);
  useEffect(() => {
    if (!isCartOpen) return;
    previousActiveElementRef.current = document.activeElement;

    // Move focus inside the drawer so keyboard users land on a sensible control
    const focusTarget = panelRef.current?.querySelector(
      'button, [href], input, [tabindex]:not([tabindex="-1"])'
    );
    if (focusTarget) {
      // small delay so the panel has time to render before focus is moved
      const id = window.setTimeout(() => focusTarget.focus(), 50);
      return () => window.clearTimeout(id);
    }
  }, [isCartOpen]);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // Lock background scroll while the drawer is open so wheel/touch
    // events on the page don't fight with scrolling inside the panel.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      // Restore focus to whatever opened the drawer (e.g., the ORDER button)
      const previous = previousActiveElementRef.current;
      if (previous && typeof previous.focus === 'function') {
        previous.focus();
      }
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen && !confirmationOrder) return null;

  return (
    <>
      {/* Checkout Order Confirmation Modal Overlay */}
      {confirmationOrder && (
        <div
          className="prime-confirmation-overlay"
          onClick={clearConfirmation}
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="confirmation-title"
          aria-describedby="confirmation-sub"
        >
          <div className="prime-confirmation-card" onClick={(e) => e.stopPropagation()} role="document">
            <span className="confirmation-badge">SELECTION RESERVED</span>
            <h2 className="confirmation-title" id="confirmation-title">ORDER RECEIVED</h2>
            <p className="confirmation-sub" id="confirmation-sub">YOUR STACK IS BEING PREPARED.</p>

            <div className="confirmation-num-box">
              <span className="num-label">ORDER NUMBER</span>
              <span className="num-value">{confirmationOrder.orderNumber}</span>
            </div>

            <div className="confirmation-summary-box">
              <div className="summary-row">
                <span>TOTAL PAID:</span>
                <span className="gold-text">${confirmationOrder.subtotal}</span>
              </div>
              <p className="confirmation-note">
                Our master chef is handcrafting your Wagyu creation.
              </p>
            </div>

            <button
              type="button"
              className="confirmation-btn"
              onClick={clearConfirmation}
            >
              BACK TO EXPERIENCE
            </button>
          </div>
        </div>
      )}

      {/* Cart & Order Drawer */}
      {isCartOpen && (
        <div
          className="prime-drawer-overlay"
          onClick={() => setIsCartOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Order and contact drawer"
        >
          <div
            className="prime-drawer-panel"
            onClick={(e) => e.stopPropagation()}
            role="document"
            ref={panelRef}
          >
            {/* Header & Tabs */}
            <div className="drawer-header">
              <div className="drawer-tabs">
                <button
                  type="button"
                  className={`drawer-tab ${activeTab === 'order' ? 'active' : ''}`}
                  onClick={() => setActiveTab('order')}
                >
                  YOUR ORDER
                </button>
                <button
                  type="button"
                  className={`drawer-tab ${activeTab === 'contact' ? 'active' : ''}`}
                  onClick={() => setActiveTab('contact')}
                >
                  CONTACT
                </button>
              </div>

              <button
                type="button"
                className="drawer-close-btn"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close Drawer"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* TAB 1: YOUR ORDER */}
            {activeTab === 'order' && (
              <div className="drawer-body">
                {cart.length === 0 ? (
                  <div className="empty-cart-state">
                    <div className="empty-cart-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <h3 className="empty-cart-title">YOUR BASKET IS EMPTY</h3>
                    <p className="empty-cart-desc">
                      Explore our menu or craft your custom Wagyu stack.
                    </p>
                  </div>
                ) : (
                  <div className="cart-items-list">
                    {cart.map((item) => (
                      <div key={item.id} className="cart-item-row">
                        <div className="cart-item-img-stage">
                          <img src={item.image} alt={item.name} className="cart-item-img" />
                        </div>

                        <div className="cart-item-details">
                          <div className="cart-item-top">
                            <span className="cart-item-name">{item.name}</span>
                            <span className="cart-item-price">${item.price * item.qty}</span>
                          </div>

                          {item.description && (
                            <span className="cart-item-desc">{item.description}</span>
                          )}

                          {/* Quantity Controls */}
                          <div className="cart-item-bottom">
                            <div className="qty-controls">
                              <button
                                type="button"
                                className="qty-btn"
                                onClick={() => updateQuantity(item.id, item.qty - 1)}
                              >
                                −
                              </button>
                              <span className="qty-num">{item.qty}</span>
                              <button
                                type="button"
                                className="qty-btn"
                                onClick={() => updateQuantity(item.id, item.qty + 1)}
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              className="remove-item-btn"
                              onClick={() => removeFromCart(item.id)}
                            >
                              REMOVE
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Footer Subtotal & Checkout Actions */}
                <div className="drawer-footer">
                  <div className="subtotal-row">
                    <span className="subtotal-label">SUBTOTAL</span>
                    <span className="subtotal-amount">${subtotal}</span>
                  </div>

                  <div className="drawer-actions">
                    <button
                      type="button"
                      className="drawer-btn btn-continue"
                      onClick={() => setIsCartOpen(false)}
                    >
                      CONTINUE BROWSING
                    </button>

                    <button
                      type="button"
                      className="drawer-btn btn-checkout"
                      disabled={cart.length === 0}
                      onClick={placeOrder}
                    >
                      PLACE ORDER
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: CONTACT INFORMATION */}
            {activeTab === 'contact' && (
              <div className="drawer-body contact-body">
                <span className="contact-eyebrow">CONCIERGE & LOCATION</span>
                <h3 className="contact-title">PRIME DIRECT</h3>

                <div className="contact-info-blocks">
                  <div className="contact-info-card">
                    <span className="info-card-label">PHONE RESERVATIONS</span>
                    <span className="info-card-val">{RESTAURANT_CONTACT.phone}</span>
                  </div>

                  <div className="contact-info-card">
                    <span className="info-card-label">CONCIERGE EMAIL</span>
                    <span className="info-card-val">{RESTAURANT_CONTACT.email}</span>
                  </div>

                  <div className="contact-info-card">
                    <span className="info-card-label">LOCATION</span>
                    <span className="info-card-val">{RESTAURANT_CONTACT.address}</span>
                  </div>

                  <div className="contact-info-card">
                    <span className="info-card-label">OPERATING HOURS</span>
                    <span className="info-card-val">{RESTAURANT_CONTACT.hours}</span>
                  </div>
                </div>

                <div className="contact-footer-note">
                  <p>Private dining and custom catering available upon request.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
