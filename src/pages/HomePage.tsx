import { lazy } from 'react';
import HeroSection from '@/components/hero-section';
import LazySection from '@/components/lazy-section';
import SEO from '@/components/seo';

const BrandsMarquee = lazy(() => import('@/components/brands-marquee'));
const HorizontalScrollStrip = lazy(() => import('@/components/horizontal-scroll-strip'));
const ImageCarousel = lazy(() => import('@/components/image-carousel'));
const WorkSection = lazy(() => import('@/components/work-section'));
const TeamSection = lazy(() => import('@/components/team-section'));
const TestimonialsSection = lazy(() => import('@/components/testimonials-section'));
const VideoShowcase = lazy(() => import('@/components/video-showcase'));
const InstagramReelsSlider = lazy(() => import('@/components/instagram-reels-slider'));
const ContactSection = lazy(() => import('@/components/contact-section'));

export default function HomePage() {
  return (
    <>
      <SEO 
        title="Luxury Footwear Strategy & Design Studio" 
        description="ATK Designs is an end-to-end luxury footwear strategy and design consultancy led by Abdul Tawwab Khan, serving global clients from London to India."
      />
      <HeroSection />
      <LazySection minHeight={160}>
        <BrandsMarquee />
      </LazySection>
      <LazySection minHeight={360}>
        <HorizontalScrollStrip />
      </LazySection>
      <LazySection minHeight={720}>
        <ImageCarousel />
      </LazySection>
      <LazySection minHeight={900}>
        <WorkSection />
      </LazySection>
      <LazySection minHeight={820}>
        <TeamSection />
      </LazySection>
      <LazySection minHeight={620}>
        <TestimonialsSection />
      </LazySection>
      <LazySection minHeight={840}>
        <VideoShowcase />
      </LazySection>
      <LazySection minHeight={760}>
        <InstagramReelsSlider />
      </LazySection>
      <LazySection minHeight={700}>
        <ContactSection />
      </LazySection>
    </>
  );
}
