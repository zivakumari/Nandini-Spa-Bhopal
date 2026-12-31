import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');

console.log('--- Starting Automated SEO, Schema & File Validation ---');

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`PASS: ${message}`);
    passedTests++;
  } else {
    console.error(`FAIL: ${message}`);
  }
}

const CANONICAL_DOMAIN = 'https://www.nandinispa.store';
const OFFICIAL_EMAIL = 'sannybhai0088@gmail.com';
const OFFICIAL_ADDRESS = 'Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028';
const NEW_MAPS_EMBED_URL = 'https://maps.google.com/maps?q=Rohan%20Plaza%2C%20C%20301%2C%20DP%20Rd%2C%20above%20Aarambh%20Banquet%20Hall%2C%20Sade%20Satra%20Nali%2C%20Hadapsar%2C%20Pune%2C%20Maharashtra%20411028&t=&z=16&ie=UTF8&iwloc=B&output=embed';
const NEW_DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=Rohan+Plaza%2C+C+301%2C+DP+Rd%2C+above+Aarambh+Banquet+Hall%2C+Sade+Satra+Nali%2C+Hadapsar%2C+Pune%2C+Maharashtra+411028';
const NEW_SEARCH_URL = 'https://www.google.com/maps/search/?api=1&query=Rohan%20Plaza%2C%20C%20301%2C%20DP%20Rd%2C%20above%20Aarambh%20Banquet%20Hall%2C%20Sade%20Satra%20Nali%2C%20Hadapsar%2C%20Pune%2C%20Maharashtra%20411028';

// 1. Validate sitemap.xml
const sitemapPath = path.join(distDir, 'sitemap.xml');
assert(fs.existsSync(sitemapPath), 'dist/sitemap.xml exists');
if (fs.existsSync(sitemapPath)) {
  const content = fs.readFileSync(sitemapPath, 'utf8');
  assert(content.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'), 'sitemap.xml has standard Sitemap 0.9 <urlset>');
  assert(content.includes(`${CANONICAL_DOMAIN}/`), 'sitemap.xml contains homepage');
  assert(content.includes(`${CANONICAL_DOMAIN}/massage-centre-mp-nagar`), 'sitemap.xml contains /massage-centre-mp-nagar');
  assert(content.includes(`${CANONICAL_DOMAIN}/full-body-massage`), 'sitemap.xml contains /full-body-massage');
  assert(content.includes(`${CANONICAL_DOMAIN}/couple-spa`), 'sitemap.xml contains /couple-spa');
  assert(content.includes(`${CANONICAL_DOMAIN}/swedish-massage`), 'sitemap.xml contains /swedish-massage');
  assert(content.includes(`${CANONICAL_DOMAIN}/aromatherapy-massage`), 'sitemap.xml contains /aromatherapy-massage');
  assert(content.includes(`${CANONICAL_DOMAIN}/luxury-spa`), 'sitemap.xml contains /luxury-spa');
  assert(content.includes(`${CANONICAL_DOMAIN}/thai-massage`), 'sitemap.xml contains /thai-massage');
  assert(content.includes(`${CANONICAL_DOMAIN}/booking`), 'sitemap.xml contains /booking');
  assert(!content.includes('/404'), 'sitemap.xml correctly excludes 404 page');
  assert(!content.includes('github.io'), 'sitemap.xml contains zero github.io references');
  assert(!content.includes('nandinispa.online'), 'sitemap.xml contains zero old nandinispa.online references');
  const locs = [...content.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert(locs.length === 15, `sitemap.xml has 15 canonical indexable URLs (got ${locs.length})`);
  assert(new Set(locs).size === locs.length, 'sitemap.xml contains zero duplicate URLs');
  assert(locs.every((u) => u.startsWith(`${CANONICAL_DOMAIN}/`)), 'every sitemap <loc> uses canonical HTTPS www.nandinispa.store domain');
  const lastmods = [...content.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);
  assert(lastmods.length === locs.length && lastmods.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)), 'every sitemap entry has a valid YYYY-MM-DD lastmod');
}

// 2. Validate robots.txt
const robotsPath = path.join(distDir, 'robots.txt');
assert(fs.existsSync(robotsPath), 'dist/robots.txt exists');
if (fs.existsSync(robotsPath)) {
  const content = fs.readFileSync(robotsPath, 'utf8');
  assert(content.includes('User-agent: *'), 'robots.txt allows all crawlers');
  assert(content.includes('Allow: /'), 'robots.txt allows root and pages');
  assert(content.includes('Allow: /assets/'), 'robots.txt explicitly allows assets directory for rendering');
  assert(content.includes(`Sitemap: ${CANONICAL_DOMAIN}/sitemap.xml`), 'robots.txt points to canonical sitemap');
  assert(content.includes('Disallow: /*.zip$'), 'robots.txt blocks private zip files');
  assert(!content.includes('Disallow: /404'), 'robots.txt lets crawlers read /404 noindex directive instead of blocking it');
  assert(!content.includes('github.io'), 'robots.txt contains zero github.io references');
  assert(!content.includes('nandinispa.online'), 'robots.txt contains zero old nandinispa.online references');
  assert(!/bhopal/i.test(content), 'robots.txt contains zero old Bhopal references');
}

// 2a. Validate vercel.json headers & host redirects
const vercelConfigPath = path.join(rootDir, 'vercel.json');
assert(fs.existsSync(vercelConfigPath), 'vercel.json exists');
if (fs.existsSync(vercelConfigPath)) {
  const vContent = fs.readFileSync(vercelConfigPath, 'utf8');
  assert(vContent.includes('text/plain; charset=UTF-8'), 'vercel.json sets text/plain charset for robots.txt');
  assert(vContent.includes('application/xml; charset=UTF-8'), 'vercel.json sets application/xml charset for sitemap.xml');
  assert(vContent.includes('must-revalidate'), 'vercel.json enforces must-revalidate on robots.txt and sitemap.xml');
  assert(vContent.includes('X-Robots-Tag') && vContent.includes('noindex, follow'), 'vercel.json sets X-Robots-Tag noindex on /404');
  assert(!vContent.includes('nandinispa.online'), 'vercel.json contains zero old nandinispa.online redirects');
  assert(!vContent.includes('"redirects"'), 'vercel.json delegates apex->www 308 redirect to Vercel Dashboard (prevents redirect loops)');
  try {
    JSON.parse(vContent);
    assert(true, 'vercel.json is valid JSON');
  } catch (err) {
    assert(false, `vercel.json parse error: ${err.message}`);
  }
}

// 2b. Validate Google Maps Integration & Official Address
const oldEmailPattern1 = new RegExp(['anil', 'bhai'].join(''), 'i');
const oldEmailPattern2 = new RegExp(['karan', 'bhai'].join(''), 'i');

const businessConfigPath = path.join(rootDir, 'src', 'config', 'business.ts');
assert(fs.existsSync(businessConfigPath), 'src/config/business.ts exists');
if (fs.existsSync(businessConfigPath)) {
  const bContent = fs.readFileSync(businessConfigPath, 'utf8');
  assert(bContent.includes(NEW_MAPS_EMBED_URL), 'business.ts contains new exact Google Maps embed URL for Pune');
  assert(bContent.includes(OFFICIAL_ADDRESS), 'business.ts contains full official new Pune business address');
  assert(bContent.includes('Rohan Plaza'), 'business.ts contains Rohan Plaza');
  assert(bContent.includes('Sade Satra Nali'), 'business.ts contains Sade Satra Nali');
  assert(bContent.includes('Hadapsar'), 'business.ts contains Hadapsar');
  assert(bContent.includes('411028'), 'business.ts contains postal code 411028');
  assert(bContent.includes('18.5089'), 'business.ts contains Pune latitude 18.5089');
  assert(bContent.includes('73.9260'), 'business.ts contains Pune longitude 73.9260');
  assert(bContent.includes(NEW_DIRECTIONS_URL), 'business.ts directions URL references new official Pune address');
  assert(bContent.includes(NEW_SEARCH_URL), 'business.ts placeUrl references new Google Maps search URL');
  assert(bContent.includes('9:00 AM') && bContent.includes('10:00 PM'), 'business.ts specifies verified daily hours (9:00 AM – 10:00 PM)');
  assert(bContent.includes(OFFICIAL_EMAIL), `business.ts contains new official email ${OFFICIAL_EMAIL}`);
  assert(!oldEmailPattern1.test(bContent), 'business.ts contains zero old anilbhai email references');
  assert(!oldEmailPattern2.test(bContent), 'business.ts contains zero old karanbhai email references');
  assert(!/bhopal|462011|Ram Gopal|Indira Press/i.test(bContent), 'business.ts contains zero old Bhopal address references');
  assert(!bContent.includes('github.io'), 'business.ts contains zero github.io references');
}

// 2c. Validate index.html
const indexHtmlPath = path.join(rootDir, 'index.html');
assert(fs.existsSync(indexHtmlPath), 'index.html exists');
if (fs.existsSync(indexHtmlPath)) {
  const iContent = fs.readFileSync(indexHtmlPath, 'utf8');
  assert(iContent.includes('"opens": "09:00"') && iContent.includes('"closes": "22:00"'), 'index.html Schema.org specifies verified daily hours (09:00 to 22:00)');
  assert(iContent.includes('9:00 AM – 10:00 PM'), 'index.html noscript specifies verified daily operating hours');
  assert(iContent.includes(OFFICIAL_EMAIL), `index.html contains new official email ${OFFICIAL_EMAIL}`);
  assert(!oldEmailPattern1.test(iContent), 'index.html contains zero old anilbhai email references');
  assert(!oldEmailPattern2.test(iContent), 'index.html contains zero old karanbhai email references');
  assert(iContent.includes('Rohan Plaza, C 301, DP Rd'), 'index.html contains new official Pune address');
  assert(iContent.includes('Sade Satra Nali'), 'index.html contains Sade Satra Nali');
  assert(iContent.includes('411028'), 'index.html contains postal code 411028');
  assert(!/bhopal|462011|Ram Gopal|Indira Press/i.test(iContent), 'index.html contains zero old Bhopal address references');
  assert(iContent.includes(CANONICAL_DOMAIN), 'index.html has canonical domain');
  assert(!iContent.includes('github.io'), 'index.html contains zero github.io references');
  assert(!iContent.includes('nandinispa.online'), 'index.html contains zero old nandinispa.online references');
}

const mapsEmbedComponentPath = path.join(rootDir, 'src', 'components', 'GoogleMapsEmbed.tsx');
assert(fs.existsSync(mapsEmbedComponentPath), 'src/components/GoogleMapsEmbed.tsx exists');
if (fs.existsSync(mapsEmbedComponentPath)) {
  const gContent = fs.readFileSync(mapsEmbedComponentPath, 'utf8');
  assert(gContent.includes('title="Nandini Spa location on Google Maps"'), 'GoogleMapsEmbed.tsx uses meaningful title attribute');
  assert(gContent.includes('loading="lazy"'), 'GoogleMapsEmbed.tsx preserves lazy loading');
  assert(gContent.includes('referrerPolicy="strict-origin-when-cross-origin"'), 'GoogleMapsEmbed.tsx preserves referrerpolicy');
  assert(gContent.includes('allowFullScreen'), 'GoogleMapsEmbed.tsx enables allowFullScreen');
}

// 3. Validate Prerendered HTML routes
const routesToCheck = [
  { file: 'index.html', title: 'Spa in Pune', canonical: `${CANONICAL_DOMAIN}/` },
  { file: 'about/index.html', title: 'About Nandini Spa', canonical: `${CANONICAL_DOMAIN}/about` },
  { file: 'services/index.html', title: 'Spa Services', canonical: `${CANONICAL_DOMAIN}/services` },
  { file: 'massage-centre-mp-nagar/index.html', title: 'Massage Centre in Hadapsar', canonical: `${CANONICAL_DOMAIN}/massage-centre-mp-nagar` },
  { file: 'full-body-massage/index.html', title: 'Full Body Massage in Pune', canonical: `${CANONICAL_DOMAIN}/full-body-massage` },
  { file: 'couple-spa/index.html', title: 'Couple Spa in Pune', canonical: `${CANONICAL_DOMAIN}/couple-spa` },
  { file: 'swedish-massage/index.html', title: 'Swedish Massage in Pune', canonical: `${CANONICAL_DOMAIN}/swedish-massage` },
  { file: 'aromatherapy-massage/index.html', title: 'Aromatherapy Massage in Pune', canonical: `${CANONICAL_DOMAIN}/aromatherapy-massage` },
  { file: 'luxury-spa/index.html', title: 'Luxury Spa in Pune', canonical: `${CANONICAL_DOMAIN}/luxury-spa` },
  { file: 'thai-massage/index.html', title: 'Thai Massage in Pune', canonical: `${CANONICAL_DOMAIN}/thai-massage` },
  { file: 'booking/index.html', title: 'Book Spa Appointment', canonical: `${CANONICAL_DOMAIN}/booking` },
  { file: 'gallery/index.html', title: 'Sanctuary Photo Gallery', canonical: `${CANONICAL_DOMAIN}/gallery` },
  { file: 'contact/index.html', title: 'Contact Nandini Spa', canonical: `${CANONICAL_DOMAIN}/contact` },
  { file: 'privacy-policy/index.html', title: 'Privacy Policy', canonical: `${CANONICAL_DOMAIN}/privacy-policy` },
  { file: 'terms/index.html', title: 'Terms & Sanctuary Etiquette', canonical: `${CANONICAL_DOMAIN}/terms` },
  { file: '404.html', title: 'Page Not Found (404)', canonical: `${CANONICAL_DOMAIN}/404`, robots: 'noindex, follow' },
];

for (const r of routesToCheck) {
  const filePath = path.join(distDir, r.file);
  assert(fs.existsSync(filePath), `HTML file exists: ${r.file}`);
  if (fs.existsSync(filePath)) {
    const html = fs.readFileSync(filePath, 'utf8');
    assert(html.includes(r.title), `${r.file} contains expected title keyword (${r.title})`);
    assert(html.includes(`canonical" href="${r.canonical}"`), `${r.file} has correct absolute canonical URL (${r.canonical})`);
    
    if (r.robots) {
      assert(html.includes(`robots" content="${r.robots}"`), `${r.file} has explicit robots directive (${r.robots})`);
    } else {
      assert(html.includes('robots" content="index, follow"'), `${r.file} has index, follow robots directive`);
    }

    assert(html.includes('property="og:title"'), `${r.file} has Open Graph title`);
    assert(html.includes('property="og:image"'), `${r.file} has Open Graph image`);
    assert(html.includes('name="twitter:card"'), `${r.file} has Twitter card`);
    assert(html.includes('application/ld+json'), `${r.file} has JSON-LD structured data`);
    assert(html.includes('<noscript>'), `${r.file} has static noscript fallback for non-JS crawlers`);
    assert(!html.includes('github.io'), `${r.file} contains zero github.io references`);
    assert(!html.includes('nandinispa.online'), `${r.file} contains zero old nandinispa.online references`);
    const canonicalCount = (html.match(/<link[^>]*rel=["']canonical["'][^>]*>/gi) || []).length;
    assert(canonicalCount === 1, `${r.file} has exactly one canonical tag (got ${canonicalCount})`);
    assert(!oldEmailPattern1.test(html), `${r.file} contains zero old anilbhai email references`);
    assert(!oldEmailPattern2.test(html), `${r.file} contains zero old karanbhai email references`);
    assert(!/bhopal|462011|Ram Gopal|Indira Press/i.test(html), `${r.file} contains zero old Bhopal address references`);
    assert(html.includes(OFFICIAL_EMAIL), `${r.file} contains official business email ${OFFICIAL_EMAIL}`);
    assert(html.includes('Rohan Plaza, C 301, DP Rd'), `${r.file} contains Rohan Plaza in new official address`);
    assert(html.includes('above Aarambh Banquet Hall'), `${r.file} contains Aarambh Banquet Hall landmark`);
    assert(html.includes('Sade Satra Nali'), `${r.file} contains Sade Satra Nali in new official address`);
    assert(html.includes('Hadapsar'), `${r.file} contains Hadapsar in new official address`);
    assert(html.includes('411028'), `${r.file} contains postal code 411028`);

    // Verify JSON-LD parses cleanly
    const jsonLdMatch = html.match(/<script(?:\s+id=["']schema-org-jsonld["'])?\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i);
    assert(jsonLdMatch !== null, `${r.file} contains JSON-LD script block`);
    if (jsonLdMatch) {
      try {
        const parsed = JSON.parse(jsonLdMatch[1]);
        assert(parsed['@context'] === 'https://schema.org', `${r.file} JSON-LD has schema.org context`);
        assert(parsed['@type'] !== undefined || parsed['@graph'] !== undefined, `${r.file} JSON-LD has @type or @graph`);
      } catch (err) {
        assert(false, `${r.file} JSON-LD parse error: ${err.message}`);
      }
    }
  }
}

console.log(`\nValidation Summary: ${passedTests} / ${totalTests} tests passed.`);
if (passedTests === totalTests) {
  console.log('SUCCESS: All Technical SEO, Sitemap, Robots, Schema, Address & Email tests passed!');
  process.exit(0);
} else {
  console.error('FAILURE: Some tests failed.');
  process.exit(1);
}
