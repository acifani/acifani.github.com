// The last step of `pnpm run build`. Browsers may keep pictures, icons, fonts and scripts for a month,
// so index.html asks for each with a version that changes with the content: /dist/main.js?v=1a2b3c4d
// All pictures share one version, which js/main.js reads from the still picture and reuses.

import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const versionOf = (...files) => {
  const hash = createHash('sha256');
  for (const file of files) hash.update(readFileSync(file));
  return hash.digest('hex').slice(0, 8);
};
const pictures = versionOf(...readdirSync('img').sort().map((name) => `img/${name}`));

const page = readFileSync('index.html', 'utf8');
writeFileSync('index.html', page.replace(/\/((?:(img|fonts|dist)\/[\w-]+|favicon|apple-touch-icon)\.\w+)/g, (path, file, folder) => (
  `${path}?v=${folder === 'img' ? pictures : versionOf(file)}`
)));
