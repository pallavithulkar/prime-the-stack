import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollStage.css';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 200;

const getFramePath = (index) =>
  `/frames/video1%20frames/frames_2026-09-03T05-45-05/${String(index).padStart(3, '0')}.jpg?v=2`;

export default function ScrollStage() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(1);
  const lastRenderedFrameRef = useRef(null);
  const rafIdRef = useRef(null);

  // Render a specific frame onto the canvas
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

    // Cover calculation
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

    lastRenderedFrameRef.current = frameIdx;
  };

  // Preload all frames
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

  // Initial draw and scroll/resize listeners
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
          // Map 0 -> 0.85 to frame 1 -> 200, 0.85 -> 1.0 holds at frame 200
          const animProgress = Math.min(self.progress / 0.85, 1);
          const targetFrame = Math.round(animProgress * (FRAME_COUNT - 1)) + 1;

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
    <div className="scroll-stage-outer" ref={containerRef} id="build">
      {!isLoaded && (
        <div className="scroll-stage-loading">
          <div className="loading-content">
            <h1 className="brand-title">PRIME</h1>
            <h2 className="brand-subtitle">THE STACK</h2>
            <div className="loading-bar-container">
              <div className="loading-bar" style={{ width: `${loadProgress}%` }} />
            </div>
            <p className="loading-text">LOADING {loadProgress}%</p>
          </div>
        </div>
      )}

      <div className={`scroll-stage-sticky ${isLoaded ? 'active' : 'hidden'}`}>
        <canvas ref={canvasRef} className="scroll-stage-canvas" role="img" aria-label="Animated burger assembly sequence" />
      </div>
    </div>
  );
}
