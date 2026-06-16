import { useEffect, useState } from 'react';
import MagneticButton from './magnetic-button';

export default function HeroSection() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isPrerender = navigator.userAgent === 'ReactSnap';

    if (prefersReducedMotion || isPrerender) return;

    const loadVideo = () => setShowVideo(true);
    const win = window as typeof window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (win.requestIdleCallback) {
      const idleId = win.requestIdleCallback(loadVideo, { timeout: 1400 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timeoutId = window.setTimeout(loadVideo, 900);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {showVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="/videos/website video home hero.webm" type="video/webm" />
        </video>
      )}

      <div
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75"
        aria-hidden="true"
      />

      <div className="relative z-10 text-left px-6 md:px-12 max-w-[1440px] mx-auto w-full">
        <h1
          className="font-heading text-4xl md:text-6xl lg:text-[5rem] leading-[1] tracking-tight mb-6 opacity-0 animate-fade-in"
          style={{ animationDelay: '120ms' }}
        >
          ATK Designs, Craft Footwear designed for YOU.
        </h1>

        <p
          className="mt-8 md:mt-12 text-muted-foreground text-sm md:text-base max-w-2xl leading-relaxed opacity-0 animate-fade-in"
          style={{ animationDelay: '260ms' }}
        >
          We are a footwear design consultancy built on 25+ years of global brand experience.
          From concept to commercially loved product, we help brands build identity, drive sales,
          and create design that resonates.
        </p>

        <div
          className="mt-10 flex flex-col sm:flex-row items-start justify-start gap-6 opacity-0 animate-fade-in"
          style={{ animationDelay: '380ms' }}
        >
          <MagneticButton
            href="/work"
            className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-full text-sm tracking-widest uppercase hover:bg-foreground/90 transition-all duration-500"
          >
            Explore Our Work
          </MagneticButton>

          <MagneticButton
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 border border-foreground/20 rounded-full text-sm tracking-widest uppercase hover:bg-foreground hover:text-background transition-all duration-500"
          >
            Get In Touch
            <span className="w-1.5 h-1.5 rounded-full bg-foreground group-hover:bg-background transition-colors" />
          </MagneticButton>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in"
        style={{ animationDelay: '520ms' }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Scroll</span>
        <div className="w-[1px] h-8 bg-foreground/30 animate-bounce" />
      </div>
    </section>
  );
}
