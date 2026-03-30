import { readdirSync, readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const CONTENT_DIR = 'public/content';
const IMG_DIR = 'public/images/lesson-content';

const courseDirs = readdirSync(CONTENT_DIR).filter(d => {
  return !d.startsWith('_') && existsSync(join(CONTENT_DIR, d));
});

let totalFixed = 0;

for (const course of courseDirs) {
  const courseContentDir = join(CONTENT_DIR, course);
  const courseImgDir = join(IMG_DIR, course);

  if (!existsSync(courseImgDir)) continue;

  const imgFiles = readdirSync(courseImgDir);
  const htmlFiles = readdirSync(courseContentDir).filter(f => f.endsWith('.html'));

  for (const htmlFile of htmlFiles) {
    const lessonSlug = htmlFile.replace('.html', '');
    const htmlPath = join(courseContentDir, htmlFile);
    let html = readFileSync(htmlPath, 'utf-8');
    let changed = false;

    // Find all images for this lesson
    const lessonImgs = imgFiles.filter(f => f.startsWith(lessonSlug + '-'));

    // Replace all img src attributes
    // Pattern 1: /_next/image?url=...&w=...&q=...
    // Pattern 2: /images/courses/...
    // Pattern 3: https://bytebytego.com/_next/image?...

    let imgIndex = 0;
    html = html.replace(/src="([^"]*?)"/g, (match, src) => {
      // Only replace image sources, not other src attributes
      const isImage = src.includes('/_next/image') ||
                      src.includes('/images/courses/') ||
                      src.includes('bytebytego.com') ||
                      src.match(/\.(png|jpg|jpeg|gif|svg|webp)/i);

      if (!isImage) return match;

      // Find the corresponding local image
      const localImg = lessonImgs[imgIndex];
      if (localImg) {
        imgIndex++;
        changed = true;
        return `src="/images/lesson-content/${course}/${localImg}"`;
      }

      return match;
    });

    if (changed) {
      writeFileSync(htmlPath, html, 'utf-8');
      totalFixed++;
      console.log(`  Fixed ${lessonSlug}: ${imgIndex} images`);
    }
  }
}

console.log(`\nFixed ${totalFixed} HTML files total`);
