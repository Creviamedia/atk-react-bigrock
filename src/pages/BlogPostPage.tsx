import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '@/lib/data';
import SEO from '@/components/seo';

const HEADING_PREFIXES = [
  'Why Brand Building',
  'Why India',
  'The Foundation',
  'Product Development and Brand',
  'The Importance of Footwear',
  'What Makes a Good',
  'Common Mistakes',
  'How ATK',
  'Final Thoughts',
  'What Is Footwear',
  'Why Footwear Development',
  'Stage',
  'Why Many Footwear',
  'Step',
  'The Growth',
  'What Makes',
  'Common Problems',
  'Why Brands',
  'India’s Strength',
  'The Advantage',
  'Why Footwear',
  'Packaging',
  'What ATK',
  'What Does',
  'Why Factories',
  'The Role',
  'Last',
  'Sole',
  'Sneaker',
  'The Evolution',
  'Why Indian',
  'The Challenges',
  'Product Development',
  'Manufacturing Complexity',
  'Scaling Challenges',
  'What Successful',
  'They Invest',
  'They Focus',
  'They Understand',
  'Large Consumer',
  'Growing Design',
  'Expanding Manufacturing',
  'Strong Entrepreneurial',
  'The Future',
  'Conclusion',
  'Manufacturing and Development',
  'The Legacy',
  'The Technical',
  'Why Development',
  'Why Sourcing',
  'How India',
  'The Opportunity',
  'Performance Construction',
  'Material Engineering',
  'Building Development',
  'Strengthening Supplier',
  'Investing in Testing',
  'Encouraging Long-Term',
  'India’s Footwear',
  'Comfort Is Not',
  'Climate Shapes',
  'Indian Consumers',
  'Cultural Relevance',
  'The Influence',
  'Indian Sneaker',
  'Why Fit',
  'Sustainability Is',
  'Breathability',
  'Durability',
  'Easy Maintenance',
  'Why Global',
  'India’s Biggest',
  'The Growth of India’s',
  'Why Sneaker',
  'The Challenge of Supplier',
  'Development Capabilities',
  'The Importance of Skilled',
  'Infrastructure Is',
  'Government Support',
  'Sustainability Could',
  'What India Must',
  'Strengthen Supplier',
  'Invest in Product',
  'Improve Technical',
  'Expand Material',
  'Focus on Quality',
  'The Rise of Sneaker',
  'India’s Demographic',
  'The Direct-to-Consumer',
  'Premiumization Is',
  'Why Global Brands Are Not',
  'The Untapped Opportunity',
  'Why Product Development Will',
  'The Importance of Sourcing',
  'Sustainability Will',
  'Why Investors',
  'Agility',
  'Community Building',
];

function isHeading(text: string): boolean {
  const t = text.trim();
  if (/^\d+\.\s/.test(t)) return true; // "1. Product Identity"
  return HEADING_PREFIXES.some((prefix) => t.startsWith(prefix));
}

function isNumberedSubheading(text: string): boolean {
  return /^\d+\.\s/.test(text.trim());
}

function BulletItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 text-sm md:text-base text-zinc-400">
      <span className="mt-[6px] shrink-0 text-white/50 text-[8px]">●</span>
      <span>{text}</span>
    </li>
  );
}

function ArticleParagraph({ text, isFirst }: { text: string; isFirst?: boolean }) {
  const trimmed = text.trim();

  // Section heading
  if (isHeading(trimmed)) {
    if (isNumberedSubheading(trimmed)) {
      return (
        <h3 className="text-white font-heading text-xl md:text-2xl tracking-tight uppercase border-l-2 border-white/30 pl-4 mt-10 mb-4">
          {trimmed}
        </h3>
      );
    }
    return (
      <h2 className="text-white font-heading text-2xl md:text-3xl tracking-tight uppercase mt-14 mb-5">
        {trimmed}
      </h2>
    );
  }

  // Paragraph containing "●" bullets embedded via \n
  if (trimmed.includes('●')) {
    const lines = trimmed.split('\n');
    const intro = lines.filter((l) => !l.trim().startsWith('●')).join(' ').trim();
    const bullets = lines.filter((l) => l.trim().startsWith('●')).map((l) => l.replace(/^●\s*/, '').trim());

    return (
      <div className="space-y-4">
        {intro && <p className="text-zinc-300 leading-relaxed">{intro}</p>}
        <ul className="list-none space-y-2 pl-2">
          {bullets.map((b, i) => <BulletItem key={i} text={b} />)}
        </ul>
      </div>
    );
  }

  // First paragraph — editorial drop cap
  if (isFirst) {
    return (
      <p className="text-white font-medium text-lg md:text-xl leading-relaxed first-letter:text-6xl first-letter:font-heading first-letter:float-left first-letter:mr-3 first-letter:leading-none">
        {trimmed}
      </p>
    );
  }

  // Default paragraph
  return <p className="text-zinc-300 leading-relaxed">{trimmed}</p>;
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const blog = blogPosts.find((p) => p.slug === slug);

  if (!blog) {
    return (
      <section className="max-w-5xl mx-auto px-6 py-40 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Article not found</h2>
        <Link to="/blog" className="text-zinc-400 hover:text-white underline">Back to Journal</Link>
      </section>
    );
  }

  const blogImageUrl = `https://www.atk-designs.com${blog.image}`.replace(/ /g, '%20');
  const publishedDate = new Date(`${blog.date} UTC`).toISOString().slice(0, 10);

  return (
    <section className="max-w-5xl mx-auto px-6 py-40">
      <SEO 
        title={blog.title} 
        description={blog.excerpt} 
        keywords="Brand building, Product development, Product design, Shoe design, footwear design, Footwear soles, Last development, Fitting and sizing, Footwear sourcing, Sneaker sourcing, Sneaker development, Sneakers design, Footwear brands n logo design, Shoe box and packaging, Shoes and accessories, Source India, Design agency, Footwear agents, Develop and manufacture in India, Best footwear source, Best footwear design agency, Best shoe sourcing partner"
        image={blog.image}
        imageAlt={blog.title}
        type="article"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: blog.title,
          description: blog.excerpt,
          image: blogImageUrl,
          datePublished: publishedDate,
          author: {
            '@type': 'Person',
            name: blog.author,
          },
          publisher: {
            '@type': 'Organization',
            name: 'ATK Designs',
            logo: {
              '@type': 'ImageObject',
              url: 'https://www.atk-designs.com/videos/images/atk-logo-192.png',
            },
          },
          mainEntityOfPage: `https://www.atk-designs.com/blog/${blog.slug}`,
        }}
      />

      <div className="mb-12">
        <Link 
          to="/blog" 
          className="text-xs tracking-[0.2em] uppercase text-zinc-400 hover:text-white transition-colors"
        >
          ← Back to Journal
        </Link>
      </div>

      <div className="flex gap-4 text-zinc-400 mb-6 text-sm items-center">
        <span className="bg-zinc-800 px-3 py-1 rounded-full text-xs text-white uppercase tracking-wider">{blog.category}</span>
        <span>{blog.date}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
        <span>{blog.readTime}</span>
      </div>

      <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-10 font-heading">
        {blog.title}
      </h1>

      <p className="text-zinc-400 text-xl md:text-2xl italic mb-10 border-l-2 border-zinc-700 pl-6">
        "{blog.excerpt}"
      </p>

      <img
        src={blog.image}
        alt={blog.title}
        decoding="async"
        sizes="(min-width: 1024px) 896px, calc(100vw - 48px)"
        className="w-full rounded-3xl mb-16 object-cover aspect-[16/9]"
      />

      {/* BLOG CONTENT */}
      <div className="space-y-6 text-base md:text-lg">
        {blog.content?.map((para: string, idx: number) => (
          <ArticleParagraph key={idx} text={para} isFirst={idx === 0} />
        ))}
      </div>

      {/* INSTAGRAM & SOCIAL LINK */}
      <div className="mt-20 pt-10 border-t border-zinc-800/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <h4 className="text-[10px] tracking-[0.3em] uppercase text-zinc-500 mb-2 font-semibold">Follow the Studio</h4>
          <p className="text-zinc-400 text-sm max-w-md">Get daily insights on footwear design, development process, and sourcing strategies.</p>
        </div>
        <a
          href="https://www.instagram.com/atkdesignlabs?igsh=MWV1bDZjeWx3aDFsbQ=="
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3 bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 text-zinc-200 hover:text-white rounded-full text-xs tracking-widest uppercase font-semibold transition-all duration-300 shrink-0"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-500">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          @atkdesignlabs
        </a>
      </div>

      {/* METADATA TAGS */}
      <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col gap-4">
        <h4 className="text-[10px] tracking-[0.3em] uppercase text-zinc-500 font-semibold">Core Competencies</h4>
        <div className="flex flex-wrap gap-2">
          {[
            'Brand building', 'Product development', 'Product design', 'Shoe design', 'Footwear design', 
            'Footwear soles', 'Last development', 'Fitting and sizing', 'Footwear sourcing', 'Sneaker sourcing', 
            'Sneaker development', 'Sneakers design', 'Footwear branding', 'Packaging design', 'Shoes & accessories', 
            'Source India', 'Design agency', 'Footwear agents', 'Manufacture in India'
          ].map((tag) => (
            <span 
              key={tag} 
              className="text-[10px] tracking-wider text-zinc-400 bg-zinc-900/40 border border-zinc-800/40 px-3 py-1.5 rounded uppercase font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

    </section>
  );
}
