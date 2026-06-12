import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  type?: 'website' | 'article';
  robots?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

const siteUrl = 'https://www.atk-designs.com';

function normalizePath(value: string) {
  const pathOnly = value.replace(/^https?:\/\/[^/]+/i, '') || '/';
  const withLeadingSlash = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  return withLeadingSlash.endsWith('/') && withLeadingSlash.length > 1
    ? withLeadingSlash.slice(0, -1)
    : withLeadingSlash;
}

function toAbsoluteUrl(value: string) {
  if (/^https?:\/\//i.test(value)) {
    return value.replace(/ /g, '%20');
  }

  return `${siteUrl}${value.startsWith('/') ? value : `/${value}`}`.replace(/ /g, '%20');
}

export default function SEO({
  title,
  description,
  keywords,
  image,
  imageAlt,
  url,
  type = 'website',
  robots,
  schema,
}: SEOProps) {
  const location = useLocation();
  
  const siteTitle = "ATK Designs | Premium Footwear Strategy, Design & Brand Building";
  const defaultDescription = "ATK Designs offers high-end footwear strategy, footwear design, technical development, sourcing, and manufacturing QC audits from London to India.";
  const defaultKeywords = "footwear design, shoe designer, footwear strategy, shoe manufacturing, ATK Designs, Abdul Tawwab Khan";
  const defaultImage = "/videos/images/atk-logo-192.png";
  
  const formattedTitle = title ? `${title} | ATK Designs` : siteTitle;
  const currentDescription = description || defaultDescription;
  const currentKeywords = keywords || defaultKeywords;
  const currentImage = toAbsoluteUrl(image || defaultImage);
  const currentImageAlt = imageAlt || `${title || 'ATK Designs'} image`;
  
  // Construct dynamic canonical URL using current route
  const currentPath = url || location.pathname;
  // Clean up trailing slash and duplicate slashes for clean canonical URLs
  const cleanPath = normalizePath(currentPath);
  const canonicalUrl = `${siteUrl}${cleanPath}`;
  const structuredData = schema
    ? (Array.isArray(schema) ? schema : [schema])
    : [];

  return (
    <Helmet>
      {/* Primary HTML Meta Tags */}
      <title>{formattedTitle}</title>
      <meta name="description" content={currentDescription} />
      <meta name="keywords" content={currentKeywords} />
      <meta name="robots" content={robots || 'index, follow'} />

      {/* Dynamic Canonical URL Tag */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook Meta Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title ? `${title} — ATK Designs` : siteTitle} />
      <meta property="og:description" content={currentDescription} />
      <meta property="og:image" content={currentImage} />
      <meta property="og:image:alt" content={currentImageAlt} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content="ATK Designs" />

      {/* Twitter Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title ? `${title} — ATK Designs` : siteTitle} />
      <meta name="twitter:description" content={currentDescription} />
      <meta name="twitter:image" content={currentImage} />
      <meta name="twitter:image:alt" content={currentImageAlt} />

      {structuredData.map((item, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
