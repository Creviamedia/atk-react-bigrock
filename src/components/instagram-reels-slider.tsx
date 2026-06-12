import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Instagram, Loader2 } from 'lucide-react';

interface InstagramReelsSliderProps { url?: string; }
const DEFAULT_REEL_URL = 'https://www.instagram.com/reel/DYzQO0zgBZT/';

const getEmbedUrl = (url: string) => {
  try {
    if (url.includes('/embed')) return url;
    const match = url.match(/(?:instagram\.com\/(?:reel|p)\/)([^/?#&]+)/);
    if (match?.[1]) return `https://www.instagram.com/reel/${match[1]}/embed/`;
    return url;
  } catch { return url; }
};

export default function InstagramReelsSlider({ url = DEFAULT_REEL_URL }: InstagramReelsSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const isPrerender = typeof navigator !== 'undefined' && navigator.userAgent === 'ReactSnap';
  const shouldLoadEmbed = isInView && !isPrerender;
  const [isLoaded, setIsLoaded] = useState(isPrerender);

  return (
    <section ref={containerRef} className="relative py-24 md:py-36 bg-background border-y border-border/30 overflow-hidden font-body text-foreground">

      {/* ========== WAVE BACKGROUND ANIMATION ========== */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">

        {/* Wave layer 1 — slowest, most opaque */}
        <div className="absolute bottom-0 left-0 w-full" style={{ height: '65%' }}>
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
            <path
              fill="rgba(255,255,255,0.03)"
              d="M0,160 C180,240 360,80 540,160 C720,240 900,80 1080,160 C1260,240 1350,120 1440,160 L1440,320 L0,320 Z"
            >
              <animateTransform attributeName="transform" type="translate" values="0,0; -200,0; 0,0" dur="12s" repeatCount="indefinite" />
            </path>
          </svg>
        </div>

        {/* Wave layer 2 — medium speed */}
        <div className="absolute bottom-0 left-0 w-full" style={{ height: '50%' }}>
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
            <path
              fill="rgba(255,255,255,0.045)"
              d="M0,200 C200,120 400,280 600,200 C800,120 1000,280 1200,200 C1320,160 1380,240 1440,200 L1440,320 L0,320 Z"
            >
              <animateTransform attributeName="transform" type="translate" values="0,0; 180,0; 0,0" dur="9s" repeatCount="indefinite" />
            </path>
          </svg>
        </div>

        {/* Wave layer 3 — fastest, sharpest */}
        <div className="absolute bottom-0 left-0 w-full" style={{ height: '38%' }}>
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
            <path
              fill="rgba(255,255,255,0.06)"
              d="M0,240 C160,160 320,280 480,240 C640,200 800,280 960,240 C1120,200 1280,280 1440,240 L1440,320 L0,320 Z"
            >
              <animateTransform attributeName="transform" type="translate" values="0,0; -160,0; 0,0" dur="7s" repeatCount="indefinite" />
            </path>
          </svg>
        </div>

        {/* Wave layer 4 — top accent shimmer */}
        <div className="absolute bottom-0 left-0 w-full" style={{ height: '80%' }}>
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
            <path
              fill="rgba(255,255,255,0.018)"
              d="M0,100 C240,200 480,40 720,120 C960,200 1200,60 1440,120 L1440,320 L0,320 Z"
            >
              <animateTransform attributeName="transform" type="translate" values="0,0; 240,0; 0,0" dur="15s" repeatCount="indefinite" />
            </path>
          </svg>
        </div>

        {/* Soft top vignette so waves don't overpower heading */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-background/70" />
      </div>

      {/* ========== MAIN CONTENT ========== */}
      <div className="px-6 md:px-12 max-w-[1440px] mx-auto relative z-10">

        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4">
            <Instagram className="w-4 h-4 text-foreground/60" />
            <span className="text-xs tracking-[0.3em] uppercase font-semibold text-muted-foreground">INSTAGRAM REEL</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 25 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl tracking-tight leading-none uppercase text-white">
            Check out our latest videos!
          </motion.h2>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center items-center w-full">

          {/* Card: h-[400px] crops the bottom Instagram UI completely */}
          <div className="group relative w-[328px] h-[400px] rounded-[2rem] overflow-hidden bg-black border border-border/60 shadow-2xl transition-all duration-500 hover:-translate-y-2">
            <div className="absolute inset-0 rounded-[2rem] border border-white/5 pointer-events-none z-30" />

            {!isLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-card">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <Instagram className="w-8 h-8 text-white animate-bounce" />
                </div>
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span className="text-xs uppercase tracking-widest font-semibold text-white/80">LOADING VIDEO...</span>
                </div>
              </div>
            )}

            {/* iframe: shifted -60px top, 600px tall → visible window = 60px to 460px = only video */}
            <div className="absolute inset-0 w-full h-full transform transition-transform duration-700 group-hover:scale-[1.02]">
              {!shouldLoadEmbed ? (
                <div className="absolute inset-0 flex items-center justify-center bg-card">
                  <Instagram className="w-12 h-12 text-white/60" />
                </div>
              ) : (
                <iframe src={getEmbedUrl(url)} onLoad={() => setIsLoaded(true)}
                  title="ATK Designs Instagram reel"
                  loading="lazy"
                  className="absolute left-0 w-full h-[600px] -top-[60px] border-0"
                  scrolling="no" allowTransparency
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" />
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
