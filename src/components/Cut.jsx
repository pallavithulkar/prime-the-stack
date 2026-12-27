import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Cut.css';

gsap.registerPlugin(ScrollTrigger);

const INGREDIENTS = [
  {
    id: 'wagyu',
    num: '01',
    name: 'WAGYU PATTY',
    tag: '100% WAGYU',
    desc: 'MAILLARD SEAR',
    detail: 'A5 Japanese Wagyu blend ground to an 80/20 lean-to-fat ratio. Seared on 260°C heavy cast iron for deep caramelised crust.',
    image: '/images/08_ingredient_wagyu-patty.webp.png?v=2'
  },
  {
    id: 'cheddar',
    num: '02',
    name: 'AGED CHEDDAR',
    tag: 'AGED 12 MONTHS',
    desc: 'MELTED SLOW',
    detail: 'Sharp vintage English cheddar, cave-aged 12 months. Slow melted directly over the searing wagyu patty.',
    image: '/images/09_ingredient_aged-cheddar.webp.png?v=2'
  },
  {
    id: 'bacon',
    num: '03',
    name: 'SMOKED BACON',
    tag: 'APPLEWOOD',
    desc: 'SLOW SMOKED',
    detail: 'Thick-cut pork belly cured with sea salt and smoked 8 hours over natural applewood timber.',
    image: '/images/10_ingredient_smoked-bacon.webp.png?v=2'
  },
  {
    id: 'mayo',
    num: '04',
    name: 'TRUFFLE MAYO',
    tag: 'PERIGORD BLACK',
    desc: 'EMULSIFIED',
    detail: 'House-made aioli infused with shaved French black winter truffle and cold-pressed extra virgin olive oil.',
    image: '/images/11_ingredient_truffle-mayo.webp.png?v=2'
  },
  {
    id: 'onion',
    num: '05',
    name: 'CARAMELISED ONION',
    tag: 'SLOW COOKED',
    desc: 'SWEET SAVOURY',
    detail: 'Thinly sliced sweet yellow onions slow-caramelised in grass-fed butter for 4 hours until jammy and rich.',
    image: '/images/13_ingredient_caramelised-onion.webp.png?v=2'
  },
  {
    id: 'pickle',
    num: '06',
    name: 'HOUSE PICKLE',
    tag: 'DILL BRINE',
    desc: 'ACID BALANCE',
    detail: 'Crisp English cucumbers quick-pickled in organic apple cider vinegar, fresh dill, and mustard seeds.',
    image: '/images/14_ingredient_house-pickle.webp.png?v=2'
  },
  {
    id: 'bun',
    num: '07',
    name: 'BRIOCHE BUN',
    tag: 'GOLDEN BUTTER',
    desc: 'TOASTED CROWN',
    detail: 'Artisanal butter brioche baked daily, lightly glazed and toasted on the grill face to seal every juice.',
    image: '/images/15_ingredient_brioche-bun.webp.png?v=2'
  }
];

export default function Cut() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    const ctx = gsap.context(() => {
      const totalPanels = INGREDIENTS.length;

      if (isMobile) {
        // On mobile, use the section's scroll progress to drive active index
        // (panels render naturally as a vertical stack — no horizontal scrub).
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(totalPanels - 1, Math.floor(p * totalPanels * 0.999));
            setActiveIndex(idx);
          }
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          onUpdate: (self) => {
            // Calculate active ingredient index with smooth spotlight duration
            const p = self.progress;
            const idx = Math.min(totalPanels - 1, Math.floor(p * totalPanels * 0.999));
            setActiveIndex(idx);
          }
        }
      });

      // Smooth horizontal track scroll
      tl.to(trackRef.current, {
        x: () => -1 * (trackRef.current.scrollWidth - window.innerWidth),
        ease: 'none'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="cut-section" id="cut">
      <div ref={stickyRef} className="cut-sticky">
        {/* Header Overlay - Fixed Left Position on Desktop */}
        <div className="cut-header">
          <span className="cut-eyebrow">06 — CUT</span>
          <h2 className="cut-title">
            INGREDIENT<br />
            JOURNEY
          </h2>
          <p className="cut-subtitle">EVERY CUT TELLS A STORY</p>
        </div>

        {/* Ambient Warm Glow */}
        <div className="cut-ambient-glow" />

        {/* Horizontal Track Container */}
        <div ref={trackRef} className="cut-track">
          {INGREDIENTS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.id}
                className={`cut-panel ${isActive ? 'active' : 'inactive'}`}
              >
                <div className="cut-panel-content">
                  {/* Hero Isolated Food Image Container (45–65% Visual Area) */}
                  <div className="cut-img-stage">
                    <div className="cut-crop-container">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cut-ingredient-img"
                        loading="eager"
                        draggable="false"
                      />
                    </div>
                  </div>

                  {/* Editorial Details Block */}
                  <div className="cut-info-block">
                    <div className="cut-num-tag">
                      <span className="cut-number">{item.num}</span>
                      <span className="cut-divider">/</span>
                      <span className="cut-tag">{item.tag}</span>
                    </div>
                    <h3 className="cut-item-name">{item.name}</h3>
                    <span className="cut-item-desc">{item.desc}</span>
                    <p className="cut-item-detail">{item.detail}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Minimal Progress Indicator */}
        <div className="cut-timeline-bar">
          <span className="cut-timeline-num">{INGREDIENTS[activeIndex].num}</span>
          <span className="cut-timeline-slash">/</span>
          <span className="cut-timeline-total">07</span>
          <div className="cut-progress-track">
            <div
              className="cut-progress-fill"
              style={{
                width: `${((activeIndex + 1) / INGREDIENTS.length) * 100}%`
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
