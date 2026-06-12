import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

type LenisInstance = {
  raf: (time: number) => void;
  destroy: () => void;
  scrollTo: (target: number, options?: { immediate?: boolean }) => void;
};

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisInstance | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isPrerender = navigator.userAgent === 'ReactSnap';
    if (prefersReducedMotion || isPrerender) return;

    let cancelled = false;
    let rafId = 0;
    let idleId: number | undefined;

    const win = window as typeof window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const start = async () => {
      const { default: Lenis } = await import('@studio-freight/lenis');
      if (cancelled) return;

      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      });

      lenisRef.current = lenis;

      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);
    };

    if (win.requestIdleCallback) {
      idleId = win.requestIdleCallback(start, { timeout: 1800 });
    } else {
      idleId = window.setTimeout(start, 1200);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) {
        if (win.cancelIdleCallback) {
          win.cancelIdleCallback(idleId);
        } else {
          window.clearTimeout(idleId);
        }
      }
      if (rafId) cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [pathname]);

  return <>{children}</>;
}
