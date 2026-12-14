import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const index = path.join(dist, 'index.html');
const notFound = path.join(dist, '404.html');

if (!fs.existsSync(index)) {
  console.error('dist/index.html was not found.');
  process.exit(1);
}

// GitHub Pages SPA fallback for unknown routes.
fs.copyFileSync(index, notFound);

// Create a real directory index for every URL in the sitemap so direct
// navigations to known routes return 200 instead of the 404 fallback.
const base = process.env.VITE_BASE_PATH || '/';
const sitemapPath = path.join(dist, 'sitemap.xml');
let created = 0;

if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

  for (const url of urls) {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(url).pathname);
    } catch {
      continue;
    }

    if (base !== '/' && pathname.startsWith(base)) {
      pathname = pathname.slice(base.length);
    } else {
      pathname = pathname.replace(/^\//, '');
    }

    const route = pathname.replace(/^\/+|\/+$/g, '');
    if (!route) continue;

    const target = path.join(dist, route);
    fs.mkdirSync(target, { recursive: true });
    fs.copyFileSync(index, path.join(target, 'index.html'));
    created += 1;
  }
}

console.log(`GitHub Pages: 404 fallback created; ${created} static route indexes generated.`);
