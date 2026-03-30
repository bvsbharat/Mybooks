import { readdirSync, readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const CONTENT_DIR = 'public/content';
let totalFixed = 0;

const courseDirs = readdirSync(CONTENT_DIR).filter(d => {
  const p = join(CONTENT_DIR, d);
  try { return require('fs').statSync(p).isDirectory(); } catch { return false; }
});

for (const course of courseDirs) {
  const dir = join(CONTENT_DIR, course);
  const htmlFiles = readdirSync(dir).filter(f => f.endsWith('.html'));

  for (const file of htmlFiles) {
    const filePath = join(dir, file);
    let html = readFileSync(filePath, 'utf-8');
    const original = html;

    // Remove srcset attributes (they point to /_next/image which doesn't work locally)
    html = html.replace(/\s+srcset="[^"]*"/g, '');

    // Remove sizes attributes (not needed without srcset)
    html = html.replace(/\s+sizes="[^"]*"/g, '');

    // Remove data-nimg attributes
    html = html.replace(/\s+data-nimg="[^"]*"/g, '');

    // Remove decoding="async" (optional, keep for perf)
    // html = html.replace(/\s+decoding="[^"]*"/g, '');

    // Remove width/height that might cause layout issues with local images
    // Actually keep them for layout stability

    // Remove style="color: transparent;" on images
    html = html.replace(/\s+style="color:\s*transparent;?"/g, '');

    if (html !== original) {
      writeFileSync(filePath, html, 'utf-8');
      totalFixed++;
    }
  }
}

console.log(`Fixed srcset in ${totalFixed} HTML files`);
