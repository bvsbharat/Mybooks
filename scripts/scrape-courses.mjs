import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, resolve } from 'path';
import https from 'https';
import http from 'http';

const BASE = 'https://bytebytego.com';
const OUT = resolve('public/content');
const IMG_OUT = resolve('public/images/lesson-content');

const COOKIES = [
  { name: 'token', value: 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjM3MzAwNzY5YTA3ZTA1MTE2ZjdlNTEzOGZhOTA5MzY4NWVlYmMyNDAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiQmhhcmF0IiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FDZzhvY0paYlV4dmZ6cGx3WmZOMjd5VEVEN2wtOVVaTXlwUkNOZVdHVGplWWNkNmpteUZQSkQwPXM5Ni1jIiwiZW50Ijp7InByb21vIjp7InMiOiJhIiwiZSI6MTc3NzQyNjk3Mn19LCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vYnl0ZWJ5dGVnby1wcmQiLCJhdWQiOiJieXRlYnl0ZWdvLXByZCIsImF1dGhfdGltZSI6MTc3NDg4NTg2MywidXNlcl9pZCI6IkhDSjdhWXdmZ3JYUzliSzhDSm95eWswdlhrMzMiLCJzdWIiOiJIQ0o3YVl3ZmdyWFM5Yks4Q0pveXlrMHZYazMzIiwiaWF0IjoxNzc0ODg1ODYzLCJleHAiOjE3NzQ4ODk0NjMsImVtYWlsIjoidWliaGFyYXRAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsImZpcmViYXNlIjp7ImlkZW50aXRpZXMiOnsiZ29vZ2xlLmNvbSI6WyIxMTE0NTE3Njg1NjgxOTE1NDU1OTQiXSwiZW1haWwiOlsidWliaGFyYXRAZ21haWwuY29tIl19LCJzaWduX2luX3Byb3ZpZGVyIjoiZ29vZ2xlLmNvbSJ9fQ.AuswFOfFrpb_Z1T_fgTrDsGmqeDZpVgLG6Z401NK_8rYVR3iRBiJLevid9Ko6DF_eWJ4HNWpY5wffYpA1WhCA3l_PWfZTfv1ZUWz3ZeQ8E0HH70_EPUk5SfcrihizVfvW1x-7DgNA_OlLoIf_-kTWhapSr71LT7Tcd9eyeG4qqUiVbp1R7FOaVsoVb-sXKxQiAWehIytp3YvRoKqWSKiNSGf98BAqyqdsMEAns-gQRbt1-iisX014wxcPwkQ3cYTcsuWogSijR7omDXr4t_eptWncj7n2AdfvhzaIoFn3NFj-YQCvDNvR3leyB2zXaIObvqoH7J0Ew0z3FM5XXDkGg', domain: '.bytebytego.com', path: '/' },
  { name: 'csrf-token', value: '1774885863795%3Ab57802906c3452ea035b0865fdc12948b7ac3ccbca05716fb1ca05153197049f', domain: '.bytebytego.com', path: '/' },
];

// All lesson URLs organized by course
const COURSES = {
  'system-design-interview': [
    '/courses/system-design-interview/foreword',
    '/courses/system-design-interview/join-discord-community',
    '/courses/system-design-interview/scale-from-zero-to-millions-of-users',
    '/courses/system-design-interview/back-of-the-envelope-estimation',
    '/courses/system-design-interview/a-framework-for-system-design-interviews',
    '/courses/system-design-interview/design-a-rate-limiter',
    '/courses/system-design-interview/design-consistent-hashing',
    '/courses/system-design-interview/design-a-key-value-store',
    '/courses/system-design-interview/design-a-unique-id-generator-in-distributed-systems',
    '/courses/system-design-interview/design-a-url-shortener',
    '/courses/system-design-interview/design-a-web-crawler',
    '/courses/system-design-interview/design-a-notification-system',
    '/courses/system-design-interview/design-a-news-feed-system',
    '/courses/system-design-interview/design-a-chat-system',
    '/courses/system-design-interview/design-a-search-autocomplete-system',
    '/courses/system-design-interview/design-youtube',
    '/courses/system-design-interview/design-google-drive',
    '/courses/system-design-interview/proximity-service',
    '/courses/system-design-interview/nearby-friends',
    '/courses/system-design-interview/google-maps',
    '/courses/system-design-interview/distributed-message-queue',
    '/courses/system-design-interview/metrics-monitoring-and-alerting-system',
    '/courses/system-design-interview/ad-click-event-aggregation',
    '/courses/system-design-interview/hotel-reservation-system',
    '/courses/system-design-interview/distributed-email-service',
    '/courses/system-design-interview/s3-like-object-storage',
    '/courses/system-design-interview/real-time-gaming-leaderboard',
    '/courses/system-design-interview/payment-system',
    '/courses/system-design-interview/digital-wallet',
    '/courses/system-design-interview/stock-exchange',
    '/courses/system-design-interview/the-learning-continues',
  ],
  'object-oriented-design-interview': [
    '/courses/object-oriented-design-interview/what-is-an-object-oriented-design-interview',
    '/courses/object-oriented-design-interview/a-framework-for-the-ood-interview',
    '/courses/object-oriented-design-interview/oop-fundamentals',
    '/courses/object-oriented-design-interview/design-a-parking-lot',
    '/courses/object-oriented-design-interview/design-a-movie-ticket-booking-system',
    '/courses/object-oriented-design-interview/design-a-unix-file-search-system',
    '/courses/object-oriented-design-interview/design-a-vending-machine',
    '/courses/object-oriented-design-interview/design-an-elevator-system',
    '/courses/object-oriented-design-interview/design-a-grocery-store-system',
    '/courses/object-oriented-design-interview/design-a-tic-tac-toe-game',
    '/courses/object-oriented-design-interview/design-a-blackjack-game',
    '/courses/object-oriented-design-interview/design-a-shipping-locker-system',
    '/courses/object-oriented-design-interview/design-an-atm-system',
    '/courses/object-oriented-design-interview/design-a-restaurant-management-system',
  ],
  'machine-learning-system-design-interview': [
    '/courses/machine-learning-system-design-interview/introduction-and-overview',
    '/courses/machine-learning-system-design-interview/visual-search-system',
    '/courses/machine-learning-system-design-interview/google-street-view-blurring-system',
    '/courses/machine-learning-system-design-interview/youtube-video-search',
    '/courses/machine-learning-system-design-interview/harmful-content-detection',
    '/courses/machine-learning-system-design-interview/video-recommendation-system',
    '/courses/machine-learning-system-design-interview/event-recommendation-system',
    '/courses/machine-learning-system-design-interview/ad-click-prediction-on-social-platforms',
    '/courses/machine-learning-system-design-interview/similar-listings-on-vacation-rental-platforms',
    '/courses/machine-learning-system-design-interview/personalized-news-feed',
    '/courses/machine-learning-system-design-interview/people-you-may-know',
  ],
  'mobile-system-design-interview': [
    '/courses/mobile-system-design-interview/introduction',
    '/courses/mobile-system-design-interview/a-framework-for-mobile-sd-interviews',
    '/courses/mobile-system-design-interview/news-feed-app',
    '/courses/mobile-system-design-interview/chat-app',
    '/courses/mobile-system-design-interview/stock-trading-app',
    '/courses/mobile-system-design-interview/pagination-library',
    '/courses/mobile-system-design-interview/hotel-reservation-app',
    '/courses/mobile-system-design-interview/google-drive-app',
    '/courses/mobile-system-design-interview/youtube-app',
    '/courses/mobile-system-design-interview/mobile-system-design-building-blocks',
    '/courses/mobile-system-design-interview/quick-reference-cheat-sheet-for-msd-interview',
  ],
  'generative-ai-system-design-interview': [
    '/courses/genai-system-design-interview/introduction-and-overview',
    '/courses/genai-system-design-interview/gmail-smart-compose',
    '/courses/genai-system-design-interview/google-translate',
    '/courses/genai-system-design-interview/chatgpt-personal-assistant-chatbot',
    '/courses/genai-system-design-interview/image-captioning',
    '/courses/genai-system-design-interview/retrieval-augmented-generation',
    '/courses/genai-system-design-interview/realistic-face-generation',
    '/courses/genai-system-design-interview/high-resolution-image-synthesis',
    '/courses/genai-system-design-interview/text-to-image-generation',
    '/courses/genai-system-design-interview/personalized-headshot-generation',
    '/courses/genai-system-design-interview/text-to-video-generation',
  ],
};

// For coding patterns, we need chapter/lesson URLs
const CODING_PATTERNS_CHAPTERS = [
  { chapter: 'two-pointers', lessons: ['introduction-to-two-pointers','pair-sum-sorted','triplet-sum','is-palindrome-valid','largest-container','shift-zeros-to-the-end','next-lexicographical-sequence'] },
  { chapter: 'hash-maps-and-sets', lessons: ['introduction-to-hash-maps-and-sets','pair-sum-unsorted','verify-sudoku-board','zero-striping','longest-chain-of-consecutive-numbers','geometric-sequence-triplets'] },
  { chapter: 'linked-lists', lessons: ['introduction-to-linked-lists','linked-list-reversal','remove-the-kth-last-node-from-a-linked-list','linked-list-intersection','lru-cache','palindromic-linked-list','flatten-a-multi-level-linked-list'] },
  { chapter: 'fast-and-slow-pointers', lessons: ['introduction-to-fast-and-slow-pointers','linked-list-loop','linked-list-midpoint','happy-number'] },
  { chapter: 'sliding-windows', lessons: ['introduction-to-sliding-windows','substring-anagrams','longest-substring-with-unique-characters','longest-uniform-substring-after-replacements'] },
  { chapter: 'binary-search', lessons: ['introduction-to-binary-search','find-the-insertion-index','first-and-last-occurrences-of-a-number','cutting-wood','find-the-target-in-a-rotated-sorted-array','find-the-median-from-two-sorted-arrays','matrix-search','local-maxima-in-array','weighted-random-selection'] },
  { chapter: 'stacks', lessons: ['introduction-to-stacks','valid-parenthesis-expression','next-largest-number-to-the-right','evaluate-expression','repeated-removal-of-adjacent-duplicates','implement-a-queue-using-stacks','maximums-of-sliding-window'] },
  { chapter: 'heaps', lessons: ['introduction-to-heaps','k-most-frequent-strings','combine-sorted-linked-lists','median-of-an-integer-stream','sort-a-k-sorted-array'] },
  { chapter: 'intervals', lessons: ['introduction-to-intervals','merge-overlapping-intervals','identify-all-interval-overlaps','largest-overlap-of-intervals'] },
  { chapter: 'prefix-sums', lessons: ['introduction-to-prefix-sums','sum-between-range','k-sum-subarrays','product-array-without-current-element'] },
  { chapter: 'trees', lessons: ['introduction-to-trees','invert-binary-tree','balanced-binary-tree-validation','rightmost-nodes-of-a-binary-tree','widest-binary-tree-level','binary-search-tree-validation','lowest-common-ancestor','build-binary-tree-from-preorder-and-inorder-traversals','maximum-sum-of-a-continuous-path-in-a-binary-tree','binary-tree-symmetry','binary-tree-columns','kth-smallest-number-in-a-binary-search-tree','serialize-and-deserialize-a-binary-tree'] },
  { chapter: 'tries', lessons: ['introduction-to-tries','design-a-trie','insert-and-search-words-with-wildcards','find-all-words-on-a-board'] },
  { chapter: 'graphs', lessons: ['introduction-to-graphs','graph-deep-copy','count-islands','matrix-infection','bipartite-graph-validation','longest-increasing-path','shortest-transformation-sequence','merging-communities','prerequisites','shortest-path','connect-the-dots'] },
  { chapter: 'backtracking', lessons: ['introduction-to-backtracking','find-all-permutations','find-all-subsets','n-queens','combinations-of-a-sum','phone-keypad-combinations'] },
  { chapter: 'dynamic-programming', lessons: ['introduction-to-dynamic-programming','climbing-stairs','minimum-coin-combination','matrix-pathways','neighborhood-burglary','longest-common-subsequence','longest-palindrome-in-a-string','maximum-subarray-sum','01-knapsack','largest-square-in-a-matrix'] },
  { chapter: 'greedy', lessons: ['introduction-to-greedy-algorithms','jump-to-the-end','gas-stations','candies'] },
  { chapter: 'sort-and-search', lessons: ['introduction-to-sort-and-search','sort-linked-list','sort-array','kth-largest-integer','dutch-national-flag'] },
  { chapter: 'bit-manipulation', lessons: ['introduction-to-bit-manipulation','hamming-weights-of-integers','lonely-integer','swap-odd-and-even-bits'] },
  { chapter: 'math-and-geometry', lessons: ['introduction-to-math-and-geometry','spiral-traversal','reverse-32-bit-integer','maximum-collinear-points','the-josephus-problem','triangle-numbers'] },
];

// Build coding patterns URLs
COURSES['coding-interview-patterns'] = [];
for (const ch of CODING_PATTERNS_CHAPTERS) {
  for (const lesson of ch.lessons) {
    COURSES['coding-interview-patterns'].push(`/courses/coding-patterns/${ch.chapter}/${lesson}`);
  }
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http;
    mod.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadFile(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        res.resume();
        return resolve(false);
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => { writeFileSync(dest, Buffer.concat(chunks)); resolve(true); });
      res.on('error', reject);
    }).on('error', reject);
  });
}

async function scrapeCourse(page, courseSlug, urls) {
  const courseDir = join(OUT, courseSlug);
  const imgDir = join(IMG_OUT, courseSlug);
  mkdirSync(courseDir, { recursive: true });
  mkdirSync(imgDir, { recursive: true });

  const manifest = [];

  for (let i = 0; i < urls.length; i++) {
    const urlPath = urls[i];
    const slug = urlPath.split('/').pop();
    const fullUrl = BASE + urlPath;

    process.stdout.write(`  [${i+1}/${urls.length}] ${slug}...`);

    try {
      await page.goto(fullUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
      // Wait for article
      await page.waitForSelector('article', { timeout: 10000 }).catch(() => null);
      // Small delay for content to render
      await page.waitForTimeout(1500);

      const data = await page.evaluate(() => {
        const article = document.querySelector('article');
        if (!article) return null;
        const imgs = [];
        article.querySelectorAll('img').forEach(img => {
          imgs.push({ src: img.src, alt: img.alt || '' });
        });
        return { html: article.innerHTML, images: imgs };
      });

      if (!data) {
        console.log(' NO ARTICLE');
        manifest.push({ slug, ok: false });
        continue;
      }

      // Download images and rewrite paths
      let html = data.html;
      for (let j = 0; j < data.images.length; j++) {
        const img = data.images[j];
        if (!img.src || img.src.startsWith('data:')) continue;

        const ext = img.src.match(/\.(png|jpg|jpeg|gif|svg|webp)/i)?.[1] || 'png';
        const imgName = `${slug}-${j}.${ext}`;
        const imgPath = join(imgDir, imgName);

        try {
          await downloadFile(img.src, imgPath);
          html = html.replaceAll(img.src, `/images/lesson-content/${courseSlug}/${imgName}`);
        } catch (e) {
          // skip failed images
        }
      }

      writeFileSync(join(courseDir, `${slug}.html`), html, 'utf-8');
      manifest.push({ slug, ok: true, size: html.length, images: data.images.length });
      console.log(` OK (${(html.length/1024).toFixed(1)}kb, ${data.images.length} imgs)`);

    } catch (err) {
      console.log(` ERROR: ${err.message.substring(0, 60)}`);
      manifest.push({ slug, ok: false, error: err.message.substring(0, 100) });
    }
  }

  writeFileSync(join(courseDir, '_manifest.json'), JSON.stringify(manifest, null, 2));
  return manifest;
}

async function main() {
  console.log('Starting scraper...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  await context.addCookies(COOKIES);
  const page = await context.newPage();

  const allResults = {};

  for (const [courseSlug, urls] of Object.entries(COURSES)) {
    console.log(`\n=== ${courseSlug} (${urls.length} lessons) ===`);
    try {
      allResults[courseSlug] = await scrapeCourse(page, courseSlug, urls);
    } catch (err) {
      console.error(`FAILED: ${err.message}`);
    }
  }

  writeFileSync(join(OUT, '_summary.json'), JSON.stringify(allResults, null, 2));
  await browser.close();
  console.log('\n=== DONE ===');
}

main().catch(console.error);
