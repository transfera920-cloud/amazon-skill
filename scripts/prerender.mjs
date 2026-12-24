import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
async function run() {
  const indexPath = path.resolve(root, 'dist/index.html');
  if (!fs.existsSync(indexPath)) throw new Error('[prerender] dist/index.html not found');
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', base: '/chapter07/' });
  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
    const appHtml = render();
    let template = fs.readFileSync(indexPath, 'utf-8');
    // replace static fallback root content with prerendered app
    const rootRe = /<div id="root">[\s\S]*?<\/div>\s*(?=<\/body>)/;
    if (!rootRe.test(template)) throw new Error('[prerender] root fallback not found');
    template = template.replace(rootRe, `<div id="root">${appHtml}</div>\n    `);
    const faqs = JSON.parse(fs.readFileSync(path.resolve(root, 'src/data/faqs.json'), 'utf-8'));
    if (faqs.length !== 9) throw new Error(`[prerender] FAQ must be 9, got ${faqs.length}`);
    const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', '@id': 'https://amazon-hike.com/chapter07/#faq',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
    template = template.replace('</head>', `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script></head>`);
    for (const key of ['登山體能與技巧｜登山技巧怎麼練', '登山技巧怎麼練', '登山體能訓練', '爬山體力怎麼練']) {
      if (!template.includes(key)) throw new Error(`[prerender] missing key phrase: ${key}`);
    }
    for (const f of faqs) if (!appHtml.includes(f.q)) throw new Error(`[prerender] visible FAQ missing: ${f.q}`);
    if ((template.match(/FAQPage/g) || []).length !== 1) throw new Error('[prerender] FAQPage must appear exactly once');
    if ((appHtml.match(/登山體能與技巧常見問題/g) || []).length !== 1) throw new Error('[prerender] visible FAQ heading must appear once');
    fs.writeFileSync(indexPath, template, 'utf-8');
    console.log(`[prerender] wrote ${template.length} bytes`);
  } finally { await vite.close(); }
}
run().catch(err => { console.error('[prerender] Failed:', err); process.exit(1); });
