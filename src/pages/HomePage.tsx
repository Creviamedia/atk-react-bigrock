import HeroSection from '@/components/hero-section';
import BrandsMarquee from '@/components/brands-marquee';
import HorizontalScrollStrip from '@/components/horizontal-scroll-strip';
import ImageCarousel from '@/components/image-carousel';
import WorkSection from '@/components/work-section';
import TeamSection from '@/components/team-section';
import TestimonialsSection from '@/components/testimonials-section';
import VideoShowcase from '@/components/video-showcase';
import InstagramReelsSlider from '@/components/instagram-reels-slider';
import ContactSection from '@/components/contact-section';

import SEO from '@/components/seo';

export default function HomePage() {
  return (
    <>
      <SEO 
        title="Luxury Footwear Strategy & Design Studio" 
        description="ATK Designs is an end-to-end luxury footwear strategy and design consultancy led by Abdul Tawwab Khan, serving global clients from London to India."
      />
      <HeroSection />
      <BrandsMarquee />
      <HorizontalScrollStrip />
      <ImageCarousel />
      <WorkSection />
      <TeamSection />
      <TestimonialsSection />
      <VideoShowcase />
      <InstagramReelsSlider />
      <ContactSection />
    </>
  );
}

