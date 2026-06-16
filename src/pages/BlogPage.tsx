import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { blogPosts } from '@/lib/data';
import MagneticButton from '@/components/magnetic-button';
import VideoShowcase from '@/components/video-showcase';
import ImageCarousel from '@/components/image-carousel';
import SEO from '@/components/seo';

const categories = ['All', 'Strategy', 'Design & Tech', 'Manufacturing'];

const MotionLink = motion.create(Link);

export default function BlogPage() {
  const heroRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <SEO
        title="The Journal — Footwear Strategy & Design Perspectives"
        description="Read articles on footwear brand strategy, outsole engineering, 3D prototyping, and ethical sourcing value chains authored by Abdul Tawwab Khan."
      />

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[50vh] flex items-end pt-36 pb-16 md:pb-24 w-full border-b border-border/20">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-[10%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-foreground/5 blur-[120px]" />
          <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-foreground/3 blur-[160px]" />
        </div>
        <div className="relative z-10 w-full px-6 md:px-12 max-w-[1440px] mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4 font-medium"
          >
            ATK Perspectives
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-6xl md:text-8xl lg:text-9xl tracking-tight leading-[0.85] text-foreground"
          >
            THE JOURNAL
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            Insights on shoe design, technical development, global sourcing, and brand architecture from 25 years in the footwear industry.
          </motion.p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto pt-16 md:pt-20">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-border/20 pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className="relative py-2 text-sm tracking-widest uppercase transition-colors duration-300 font-medium text-muted-foreground hover:text-foreground"
            >
              <span className={activeCategory === category ? 'text-foreground font-semibold' : ''}>{category}</span>
              {activeCategory === category && (
                <motion.div
                  layoutId="activeCategoryUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-foreground"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto py-16 md:py-24">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, idx) => (
              <MotionLink
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group cursor-pointer flex flex-col justify-between h-full border border-border/10 hover:border-border/30 bg-secondary/10 hover:bg-secondary/20 rounded-2xl overflow-hidden p-6 md:p-8 transition-all duration-500 hover:-translate-y-1"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted mb-8">
                    <img
                      src={post.image} alt={post.title}
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-md border border-border/30 px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-medium">
                      {post.category}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <span>{post.date}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-border" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-heading text-3xl md:text-4xl tracking-tight leading-tight group-hover:text-muted-foreground transition-colors duration-300 mb-4 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8 line-clamp-3">{post.excerpt}</p>
                </div>
                <div className="flex items-center gap-2 text-xs tracking-widest uppercase border-t border-border/20 pt-6 group-hover:text-muted-foreground transition-colors">
                  <span>Read Article</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transform group-hover:translate-x-1 transition-transform">
                    <path d="M1 6H11M11 6L6 1M11 6L6 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </MotionLink>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <VideoShowcase />
      <ImageCarousel />

      {/* CTA */}
      <section className="py-24 md:py-40 bg-secondary/30 border-y border-border/30 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto text-center flex flex-col items-center">
          <h2 className="font-heading text-5xl md:text-7xl tracking-tight mb-8">HAVE A BRIEF IN MIND?</h2>
          <p className="text-muted-foreground text-sm max-w-md mb-10 leading-relaxed">
            Let's talk about your project and how our strategic and design perspective can elevate your footwear brand.
          </p>
          <MagneticButton
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-4 bg-foreground text-background rounded-full text-sm tracking-widest uppercase hover:bg-foreground/90 transition-all duration-500"
          >
            Start the Conversation
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
