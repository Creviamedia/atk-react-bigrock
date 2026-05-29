import { Link } from 'react-router-dom';
import SEO from '@/components/seo';

export default function NotFoundPage() {
  return (
    <>
      <SEO
        title="404 Page Not Found"
        description="The page you are looking for does not exist. Return to ATK Designs to explore premium footwear strategy, design, and sourcing."
        robots="noindex, nofollow"
      />
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="font-heading text-8xl md:text-[12rem] tracking-tight leading-none mb-4">404</h1>
          <p className="text-muted-foreground text-lg mb-8">Page not found</p>
          <Link
            to="/"
            className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-full text-sm tracking-widest uppercase hover:bg-foreground/90 transition-all duration-500"
          >
            Go Home
          </Link>
        </div>
      </div>
    </>
  );
}
