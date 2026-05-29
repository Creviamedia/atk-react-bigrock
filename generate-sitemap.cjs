const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, 'src', 'lib', 'data.ts');
const sitemapPath = path.join(__dirname, 'public', 'sitemap.xml');

console.log('Generating dynamic sitemap...');

if (!fs.existsSync(dataFilePath)) {
  console.error('Error: Data file not found at:', dataFilePath);
  process.exit(1);
}

const fileContent = fs.readFileSync(dataFilePath, 'utf8');

// Helper to extract slugs between target blocks
function extractSlugsFromBlock(content, blockStartPattern) {
  const startIndex = content.indexOf(blockStartPattern);
  if (startIndex === -1) {
    console.warn(`Warning: Could not find block start pattern: "${blockStartPattern}"`);
    return [];
  }
  
  const equalsIndex = content.indexOf('=', startIndex);
  if (equalsIndex === -1) return [];
  
  let i = content.indexOf('[', equalsIndex);
  if (i === -1) return [];
  
  let bracketCount = 1;
  const startBracketIndex = i;
  i++;
  
  while (i < content.length && bracketCount > 0) {
    if (content[i] === '[') bracketCount++;
    else if (content[i] === ']') bracketCount--;
    i++;
  }
  
  const blockContent = content.slice(startBracketIndex, i);
  
  const slugRegex = /slug:\s*['"`]([^'"`]+)['"`]/g;
  const slugs = [];
  let match;
  while ((match = slugRegex.exec(blockContent)) !== null) {
    slugs.push(match[1]);
  }
  return slugs;
}

const projectSlugs = extractSlugsFromBlock(fileContent, 'export const projects');
const blogSlugs = extractSlugsFromBlock(fileContent, 'export const blogPosts');

console.log(`Successfully parsed ${projectSlugs.length} projects and ${blogSlugs.length} blog posts.`);

const currentDate = new Date().toISOString().split('T')[0];

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Core Pages -->
  <url>
    <loc>https://www.atk-designs.com/</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://www.atk-designs.com/services</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.atk-designs.com/work</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://www.atk-designs.com/about</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.atk-designs.com/sustainability</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://www.atk-designs.com/testimonials</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://www.atk-designs.com/blog</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://www.atk-designs.com/contact</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Dynamic Project Pages -->
`;

projectSlugs.forEach(slug => {
  xml += `  <url>
    <loc>https://www.atk-designs.com/work/${slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>\n`;
});

xml += `
  <!-- Dynamic Blog Pages -->
`;

blogSlugs.forEach(slug => {
  xml += `  <url>
    <loc>https://www.atk-designs.com/blog/${slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>\n`;
});

xml += `</urlset>`;

try {
  fs.writeFileSync(sitemapPath, xml);
  console.log(`Sitemap successfully written to: ${sitemapPath}`);
} catch (err) {
  console.error('Error writing sitemap.xml:', err);
  process.exit(1);
}
