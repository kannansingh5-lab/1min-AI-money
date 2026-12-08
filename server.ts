import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isDev = process.env.NODE_ENV === 'development';

function getOrigin(req: express.Request): string {
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto =
    (Array.isArray(protoHeader) ? protoHeader[0] : protoHeader)?.split(',')[0]?.trim() ||
    req.protocol ||
    'https';
  const host = req.get('host');
  if (host) {
    return `${proto}://${host}`;
  }
  if (process.env.APP_URL && /^https?:\/\//i.test(process.env.APP_URL)) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  return 'https://smartbuzz.store';
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Dynamic XML Sitemap reflecting live domain
  app.get('/sitemap.xml', (req, res) => {
    const origin = getOrigin(req);
    const urls = [
      { loc: `${origin}/`, priority: '1.0', includeImages: true },
      { loc: `${origin}/?focus=side-income`, priority: '0.9', includeImages: false },
      { loc: `${origin}/?focus=digital-workflows`, priority: '0.9', includeImages: false },
      { loc: `${origin}/?focus=content-funnels`, priority: '0.9', includeImages: false },
      { loc: `${origin}/?focus=skill-building`, priority: '0.9', includeImages: false },
    ];

    const imagesXml = `
    <image:image>
      <image:loc>https://lh3.googleusercontent.com/aida/ALJJyrDMKg4seiFNZPlUif99C48vHLsAE3L6xVpUTrMEUulbIwzMSdDOZMuy6gD5z_RthNGHGcAm0asI-gmG9vRv37iL2phlRKJV5X-J-ukGkaOdYl-9pGfGwE_TuyyQUeeWkMZjNpDMLnGG7x0SiRTVVDTzNGXHjk8YPzTbt9mu7Z2_QA0z7V6tfukP886ci3wAnYqfHasZ2ehTNtMe_BHj3uAc735Dif8ajHOP54SvWd2khsb2OPzNYuTuunREBSCe</image:loc>
      <image:title>AI Income Machine Workflow and Analytics Dashboard Preview</image:title>
    </image:image>
    <image:image>
      <image:loc>https://lh3.googleusercontent.com/aida/ALJJyrD_6Nm9UHymaeRxQTa7N2DiTAoLDnZqi-2e5SdKs0-L7goPgsOLCUTEAIAcnnsCuvFqQAE6QXlJ0D6MN6rEqhOWlmWTOg8-UqUIFoFqB04rX4v28GNf85M2xtnUGFlp3ymlA_aZWrpDTgIYgVeHSAHbG_zt1Ea-kH91iglRwhf1EDZpJ8C9p1-FSUdKH5JDOuPgO0jsnyQp44QbwQQ62LVXgk631QE7_R2yXBjc9dRYLs9k-lcbn4ioCk_rSeM</image:loc>
      <image:title>Mobile 24/7 AI Automation Workflow Interface</image:title>
    </image:image>
    <image:image>
      <image:loc>https://lh3.googleusercontent.com/aida/ALJJyrBgG_eIwwCQJj0rLYlHeX9b5d_-G9kH4Q2m1hI7RMpYXOB339u-rH57l9TC7kfngB6iUMP-zaAb0mmDemZm747w2qi0M98ANJHofZfQCr8bf6EjrKLD4aICUTvzjBJximeuB6tTUWpHmSj4OA6r9RyEc9qluXnSBxelG6C4j6andRsAMKf1kY51CGYql0h3A-lG0Abs5bIbcCPuSgtq5gKhJsv53tp-ppqOJmIfIQ6I94sPUkmn5-fchbDIZ80</image:loc>
      <image:title>AI Income Starter Checklist and Funnel Blueprint</image:title>
    </image:image>`;

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>${urls
      .map(
        (u) => `
  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>2026-12-08</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>${u.includeImages ? imagesXml : ''}
  </url>`,
      )
      .join('')}
</urlset>
`;

    res.type('application/xml; charset=utf-8').send(xml);
  });

  // Dynamic robots.txt pointing to live sitemap URL
  app.get('/robots.txt', (req, res) => {
    const origin = getOrigin(req);
    res
      .type('text/plain; charset=utf-8')
      .send(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  });

  if (isDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));

    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SmartBuzz server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
