import { useOrder } from '../context/OrderContext';
import { useEffect, useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const {
    totalItemCount,
    setIsCartOpen,
    setIsMenuOpen,
    isMobileNavOpen,
    setIsMobileNavOpen,
    setActiveTab
  } = useOrder();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('build');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav link that matches the section currently in view
  // (helps users orient themselves as they scroll through the long page).
  useEffect(() => {
    const sectionIds = ['lineup', 'build', 'exploded', 'stack', 'sear', 'craft', 'cut', 'story'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Prefer the entry that is most centered in the viewport
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        // A section is "active" when it occupies the middle band of the viewport
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (sectionId) => {
    setIsMobileNavOpen(false);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenOrder = () => {
    setIsMobileNavOpen(false);
    setActiveTab('order');
    setIsCartOpen(true);
  };

  return (
    <>
      <header className={`prime-navbar ${scrolled ? 'scrolled' : ''}`} role="banner">
        <div className="navbar-container">
          {/* Left Brand */}
          <div
            className="navbar-brand"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            role="button"
            tabIndex={0}
            aria-label="Scroll to top"
            onKeyDown={(e) => e.key === 'Enter' && window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className="brand-primary">PRIME</span>
            <span className="brand-dot">·</span>
            <span className="brand-secondary">THE STACK</span>
          </div>

          {/* Center/Right Desktop Navigation */}
          <nav className="navbar-links container-desktop" role="navigation" aria-label="Main navigation">
            <button
              type="button"
              className={`nav-link ${activeSection === 'lineup' ? 'active' : ''}`}
              onClick={() => handleNavClick('lineup')}
              aria-current={activeSection === 'lineup' ? 'true' : undefined}
            >
              LINE-UP
            </button>
            <button
              type="button"
              className={`nav-link ${activeSection === 'build' ? 'active' : ''}`}
              onClick={() => handleNavClick('build')}
              aria-current={activeSection === 'build' ? 'true' : undefined}
            >
              BUILD
            </button>
            <button
              type="button"
              className={`nav-link ${activeSection === 'exploded' ? 'active' : ''}`}
              onClick={() => handleNavClick('exploded')}
              aria-current={activeSection === 'exploded' ? 'true' : undefined}
            >
              EXPLODED
            </button>
            <button
              type="button"
              className={`nav-link ${activeSection === 'stack' ? 'active' : ''}`}
              onClick={() => handleNavClick('stack')}
              aria-current={activeSection === 'stack' ? 'true' : undefined}
            >
              THE STACK
            </button>
            <button
              type="button"
              className={`nav-link ${activeSection === 'sear' ? 'active' : ''}`}
              onClick={() => handleNavClick('sear')}
              aria-current={activeSection === 'sear' ? 'true' : undefined}
            >
              SEAR
            </button>
            <button
              type="button"
              className={`nav-link ${activeSection === 'craft' ? 'active' : ''}`}
              onClick={() => handleNavClick('craft')}
              aria-current={activeSection === 'craft' ? 'true' : undefined}
            >
              CRAFT
            </button>
            <button
              type="button"
              className={`nav-link ${activeSection === 'cut' ? 'active' : ''}`}
              onClick={() => handleNavClick('cut')}
              aria-current={activeSection === 'cut' ? 'true' : undefined}
            >
              CUT
            </button>
            <button
              type="button"
              className={`nav-link ${activeSection === 'story' ? 'active' : ''}`}
              onClick={() => handleNavClick('story')}
              aria-current={activeSection === 'story' ? 'true' : undefined}
            >
              STORY
            </button>
          </nav>

          {/* Right Action: ORDER Cart Button */}
          <div className="navbar-actions">
            <button
              type="button"
              className="nav-order-btn"
              onClick={handleOpenOrder}
              aria-label={`Open order drawer, ${totalItemCount} items in cart`}
            >
              <span className="order-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1.6" />
                  <circle cx="18" cy="21" r="1.6" />
                  <path d="M3 3h2l2.5 12.5A2 2 0 0 0 9.5 17h8.5a2 2 0 0 0 2-1.6L21.5 8H6" />
                </svg>
              </span>
              <span>ORDER</span>
              <span className={`order-badge ${totalItemCount > 0 ? 'has-items' : ''}`}>
                {String(totalItemCount).padStart(2, '0')}
              </span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className={`mobile-hamburger ${isMobileNavOpen ? 'open' : ''}`}
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              aria-label={isMobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileNavOpen}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Full-Screen Overlay */}
      {isMobileNavOpen && (
        <div className="mobile-nav-overlay" onClick={() => setIsMobileNavOpen(false)} role="dialog" aria-modal="true">
          <div className="mobile-nav-content" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-nav-header">
              <span className="mobile-nav-brand">PRIME</span>
              <button
                type="button"
                className="mobile-nav-close"
                onClick={() => setIsMobileNavOpen(false)}
                aria-label="Close navigation menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="mobile-nav-menu">
              <button
                type="button"
                className={`mobile-nav-item ${activeSection === 'lineup' ? 'active' : ''}`}
                onClick={() => handleNavClick('lineup')}
                aria-current={activeSection === 'lineup' ? 'true' : undefined}
              >
                LINE-UP
              </button>
              <button
                type="button"
                className={`mobile-nav-item ${activeSection === 'build' ? 'active' : ''}`}
                onClick={() => handleNavClick('build')}
                aria-current={activeSection === 'build' ? 'true' : undefined}
              >
                BUILD
              </button>
              <button
                type="button"
                className={`mobile-nav-item ${activeSection === 'exploded' ? 'active' : ''}`}
                onClick={() => handleNavClick('exploded')}
                aria-current={activeSection === 'exploded' ? 'true' : undefined}
              >
                EXPLODED
              </button>
              <button
                type="button"
                className={`mobile-nav-item ${activeSection === 'stack' ? 'active' : ''}`}
                onClick={() => handleNavClick('stack')}
                aria-current={activeSection === 'stack' ? 'true' : undefined}
              >
                THE STACK
              </button>
              <button
                type="button"
                className={`mobile-nav-item ${activeSection === 'sear' ? 'active' : ''}`}
                onClick={() => handleNavClick('sear')}
                aria-current={activeSection === 'sear' ? 'true' : undefined}
              >
                SEAR
              </button>
              <button
                type="button"
                className={`mobile-nav-item ${activeSection === 'craft' ? 'active' : ''}`}
                onClick={() => handleNavClick('craft')}
                aria-current={activeSection === 'craft' ? 'true' : undefined}
              >
                CRAFT
              </button>
              <button
                type="button"
                className={`mobile-nav-item ${activeSection === 'cut' ? 'active' : ''}`}
                onClick={() => handleNavClick('cut')}
                aria-current={activeSection === 'cut' ? 'true' : undefined}
              >
                CUT
              </button>
              <button
                type="button"
                className={`mobile-nav-item ${activeSection === 'story' ? 'active' : ''}`}
                onClick={() => handleNavClick('story')}
                aria-current={activeSection === 'story' ? 'true' : undefined}
              >
                STORY
              </button>
              <button type="button" className="mobile-nav-item gold-highlight" onClick={handleOpenOrder}>
                ORDER ({totalItemCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
