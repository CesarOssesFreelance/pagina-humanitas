import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argument = process.argv[2];
let base;
if (argument) {
  base = new URL(argument);
  if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash) {
    throw new Error('Usa la URL publica HTTPS, sin credenciales, parametros ni fragmentos.');
  }
  base.pathname = base.pathname.replace(/\/$/, '') + '/';
}
const asset = name => base ? new URL(name, base).href : name;
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const title = 'Humanitas IC | Formación para la inclusión educativa';
const description = 'Capacitación y asesoría ATE para comunidades educativas de todo Chile. Autismo, inclusión, PIE y Diseño Universal para el Aprendizaje.';
const image = asset('assets/img/social/humanitas-compartir.png');
const organization = {
  '@context': 'https://schema.org', '@type': 'EducationalOrganization',
  name: 'Humanitas IC', alternateName: 'Humanitas IC, Instituto de Capacitación',
  description, slogan: 'Humanizar la educación, transformar la escuela.',
  email: 'contacto@humanitasic.cl',
  foundingDate: '2017', areaServed: { '@type': 'Country', name: 'Chile' },
  knowsAbout: ['Inclusión educativa', 'Autismo', 'Diseño Universal para el Aprendizaje', 'Asistencia Técnica Educativa'],
  ...(base ? { url: base.href, '@id': base.href + '#organizacion', logo: asset('assets/img/social/humanitas-logo.png') } : {})
};
const metadata = `<!-- SEO:BEGIN -->
  <meta name="description" content="${description}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#070708">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_CL">
  <meta property="og:site_name" content="Humanitas IC">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${escape(image)}">
  <meta property="og:image:secure_url" content="${escape(image)}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Humanitas IC. Humanizar la educación, transformar la escuela.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${escape(image)}">
  <meta name="twitter:image:alt" content="Logo de Humanitas IC y su lema institucional.">
  ${base ? `<link rel="canonical" href="${escape(base.href)}">\n  <meta property="og:url" content="${escape(base.href)}">` : '<!-- Ejecutar scripts/configure-seo.mjs con la URL publica antes de compartir el sitio. -->'}
  <script type="application/ld+json">${JSON.stringify(organization).replaceAll('<', '\\u003c')}</script>
  <!-- SEO:END -->`;
const index = path.join(root, 'index.html');
let html = readFileSync(index, 'utf8');
if (html.includes('<!-- SEO:BEGIN -->')) {
  html = html.replace(/<!-- SEO:BEGIN -->[\s\S]*?<!-- SEO:END -->/, () => metadata);
} else {
  html = html.replace(/\s*<meta name="(?:description|keywords)"[^>]*>/g, '');
  html = html.replace('</title>', '</title>\n  ' + metadata);
}
writeFileSync(index, html);
writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nAllow: /\n' + (base ? `\nSitemap: ${new URL('sitemap.xml', base).href}\n` : ''));
if (base) {
  writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(base.href)}</loc></url></urlset>\n`);
}
console.log(base ? `SEO configurado para ${base.href}` : 'SEO preparado. Falta configurar la URL publica para canonical, sitemap e imagenes absolutas.');
