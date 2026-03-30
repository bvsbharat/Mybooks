import { readdirSync, readFileSync, writeFileSync, renameSync } from 'fs';
import { join, extname } from 'path';
import { execSync } from 'child_process';

const IMG_BASE = 'public/images/lesson-content';
const CONTENT_BASE = 'public/content';

const courseDirs = readdirSync(IMG_BASE);
let renamedCount = 0;
const renames = []; // track old->new for HTML updates

for (const course of courseDirs) {
  const imgDir = join(IMG_BASE, course);
  const files = readdirSync(imgDir);

  for (const file of files) {
    const filePath = join(imgDir, file);

    // Use `file` command to detect actual type
    try {
      const result = execSync(`file -b "${filePath}"`, { encoding: 'utf-8' }).trim();
      const currentExt = extname(file).toLowerCase();
      let correctExt = currentExt;

      if (result.includes('Web/P') || result.includes('RIFF') || result.includes('WebP')) {
        correctExt = '.webp';
      } else if (result.includes('PNG')) {
        correctExt = '.png';
      } else if (result.includes('JPEG') || result.includes('JFIF')) {
        correctExt = '.jpg';
      } else if (result.includes('SVG') || result.includes('XML')) {
        correctExt = '.svg';
      } else if (result.includes('GIF')) {
        correctExt = '.gif';
      }

      if (correctExt !== currentExt) {
        const newFile = file.replace(currentExt, correctExt);
        const newPath = join(imgDir, newFile);
        renameSync(filePath, newPath);
        renames.push({
          course,
          oldPath: `/images/lesson-content/${course}/${file}`,
          newPath: `/images/lesson-content/${course}/${newFile}`,
        });
        renamedCount++;
      }
    } catch (e) {
      // skip
    }
  }
}

console.log(`Renamed ${renamedCount} files`);

// Now update HTML files to reference the new extensions
let htmlFixed = 0;
for (const course of readdirSync(CONTENT_BASE)) {
  const contentDir = join(CONTENT_BASE, course);
  let htmlFiles;
  try {
    htmlFiles = readdirSync(contentDir).filter(f => f.endsWith('.html'));
  } catch { continue; }

  const courseRenames = renames.filter(r => r.course === course);
  if (courseRenames.length === 0) continue;

  for (const htmlFile of htmlFiles) {
    const htmlPath = join(contentDir, htmlFile);
    let html = readFileSync(htmlPath, 'utf-8');
    let changed = false;

    for (const rename of courseRenames) {
      if (html.includes(rename.oldPath)) {
        html = html.replaceAll(rename.oldPath, rename.newPath);
        changed = true;
      }
    }

    if (changed) {
      writeFileSync(htmlPath, html, 'utf-8');
      htmlFixed++;
    }
  }
}

console.log(`Updated ${htmlFixed} HTML files with new image paths`);
