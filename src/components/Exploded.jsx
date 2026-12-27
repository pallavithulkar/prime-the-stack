import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Exploded.css';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 200;

const getFramePath = (index) =>
  `/frames/video%202%20frames/frames_2026-09-03T07-31-13/${String(index).padStart(3, '0')}.jpg?v=2`;

export default function Exploded() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const headerRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(1);
  const rafIdRef = useRef(null);

  // Render current target frame to canvas with cover/contain scaling & high DPR
  const renderFrame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frameIdx = currentFrameRef.current;
    const img = imagesRef.current[frameIdx - 1];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, Math.floor(width * dpr), Math.floor(height * dpr));

    // Canvas cover & containment math
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;
    let renderW, renderH, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      renderW = width;
      renderH = width / imgRatio;
      offsetX = 0;
      offsetY = (height - renderH) / 2;
    } else {
      renderW = height * imgRatio;
      renderH = height;
      offsetX = (width - renderW) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    ctx.restore();
  };

  // Preload all 200 frames
  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    const images = new Array(FRAME_COUNT);

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);

      const onImageFinish = () => {
        if (!isMounted) return;
        loadedCount++;
        const pct = Math.round((loadedCount / FRAME_COUNT) * 100);
        setLoadProgress(pct);

        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = images;
          setIsLoaded(true);
        }
      };

      img.onload = onImageFinish;
      img.onerror = onImageFinish;
      images[i - 1] = img;
    }

    return () => {
      isMounted = false;
      imagesRef.current = [];
    };
  }, []);

  // Initial draw & scroll / resize handlers
  useEffect(() => {
    if (!isLoaded) return;

    // Initial render
    renderFrame();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          let targetFrame;

          // TIMELINE MAPPING:
          // 0–10%: Show assembled burger (Frame 1)
          // 10–55%: Explosion sequence (Frame 1 -> Frame 130)
          // 55–70%: Hold full exploded burger (Frame 130)
          // 70–95%: Reassembly sequence (Frame 130 -> Frame 200)
          // 95–100%: Hold final assembled burger (Frame 200)
          if (progress <= 0.10) {
            targetFrame = 1;
          } else if (progress <= 0.55) {
            const p = (progress - 0.10) / 0.45;
            targetFrame = Math.round(1 + p * (130 - 1));
          } else if (progress <= 0.70) {
            targetFrame = 130;
          } else if (progress <= 0.95) {
            const p = (progress - 0.70) / 0.25;
            targetFrame = Math.round(130 + p * (200 - 130));
          } else {
            targetFrame = 200;
          }

          if (targetFrame !== currentFrameRef.current) {
            currentFrameRef.current = targetFrame;
            if (!rafIdRef.current) {
              rafIdRef.current = requestAnimationFrame(() => {
                renderFrame();
                rafIdRef.current = null;
              });
            }
          }
        }
      });
    }, containerRef);

    const onResize = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(() => {
          renderFrame();
          rafIdRef.current = null;
        });
      }
    };

    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('resize', onResize);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [isLoaded]);

  return (
    <section className="exploded-section" ref={containerRef} id="exploded">
      <div className={`exploded-sticky ${isLoaded ? 'loaded' : 'loading'}`}>
        {/* Loading Indicator */}
        {!isLoaded && (
          <div className="exploded-loading-overlay">
            <span className="exploded-loading-text">LOADING {loadProgress}%</span>
          </div>
        )}

        {/* Cinematic Canvas */}
        <canvas ref={canvasRef} className="exploded-canvas" role="img" aria-label="Exploded burger view animation" />

        {/* Editorial Text Overlay */}
        <div className="exploded-header" ref={headerRef}>
          <span className="exploded-eyebrow">03 / EXPLODED</span>
          <h2 className="exploded-title">EVERYTHING IN ITS PLACE.</h2>
        </div>
      </div>
    </section>
  );
}
