import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isDev = process.env.NODE_ENV === 'development';

function getOrigin(req: express.Request): string {
  const host = req.get('host');
  if (host) {
    const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');
    const protoHeader = req.headers['x-forwarded-proto'];
    const forwardedProto = (Array.isArray(protoHeader) ? protoHeader[0] : protoHeader)
      ?.split(',')[0]
      ?.trim();
    const proto = isLocal ? forwardedProto || req.protocol || 'http' : 'https';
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
      { loc: `${origin}/sitemap`, priority: '0.6', includeImages: false },
    ];

    const imagesXml = `
    <image:image>
      <image:loc>${escapeXml(origin)}/src/assets/images/ai_income_dashboard_1796715801937.jpg</image:loc>
      <image:title>AI Income Machine Workflow and Analytics Dashboard Preview</image:title>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(origin)}/src/assets/images/mobile_ai_workflow_1796715802692.jpg</image:loc>
      <image:title>Mobile 24/7 AI Automation Workflow Interface</image:title>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(origin)}/src/assets/images/checklist_blueprint_1796715801109.jpg</image:loc>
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

  // Dynamic Sitemap Index
  app.get('/sitemap_index.xml', (req, res) => {
    const origin = getOrigin(req);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${escapeXml(origin)}/sitemap.xml</loc>
    <lastmod>2026-12-08</lastmod>
  </sitemap>
</sitemapindex>
`;
    res.type('application/xml; charset=utf-8').send(xml);
  });

  // Plain-text Sitemap
  app.get('/sitemap.txt', (req, res) => {
    const origin = getOrigin(req);
    const lines = [
      `${origin}/`,
      `${origin}/?focus=side-income`,
      `${origin}/?focus=digital-workflows`,
      `${origin}/?focus=content-funnels`,
      `${origin}/?focus=skill-building`,
      `${origin}/sitemap`,
    ];
    res.type('text/plain; charset=utf-8').send(`${lines.join('\n')}\n`);
  });

  // Dynamic robots.txt pointing to live sitemap URL
  app.get('/robots.txt', (req, res) => {
    const origin = getOrigin(req);
    res
      .type('text/plain; charset=utf-8')
      .send(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  });

  if (isDev) {
    app.use(express.static(path.resolve(__dirname, 'public'), { index: false }));
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
      },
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
