import { createHash } from 'node:crypto';
import { copyFileSync, cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import Home from './pages/index.jsx';
import WhatWeBuild from './pages/what-we-build.jsx';
import BuildWithUs from './pages/build-with-us.jsx';
import OurWork from './pages/our-work.jsx';
import WhatsNext from './pages/whats-next.jsx';

const pages = [
  ['index', Home],
  ['what-we-build', WhatWeBuild],
  ['build-with-us', BuildWithUs],
  ['our-work', OurWork],
  ['whats-next', WhatsNext],
];

mkdirSync('dist', { recursive: true });
const versionedAssets = ['styles.css', 'script.js', 'what-we-build-data.js', 'site-sections-data.js'];
const assetUrls = new Map(versionedAssets.map((file) => {
  const content = readFileSync(file);
  const revision = createHash('sha256').update(content).digest('hex').slice(0, 12);
  const versioned = file.replace(/\.(css|js)$/, `.${revision}.$1`);
  writeFileSync(`dist/${versioned}`, content);
  return [file, versioned];
}));

for (const [name, Page] of pages) {
  const document = renderToStaticMarkup(<Page />).replace(
    /\b(href|src)="([^"]+)"/g,
    (attribute, name, url) => assetUrls.has(url) ? `${name}="${assetUrls.get(url)}"` : attribute,
  );
  writeFileSync(`dist/${name}.html`, document.startsWith('<!DOCTYPE') ? document : `<!doctype html>${document}`);
}

for (const file of [
  'styles.css', 'script.js', 'what-we-build-data.js', 'site-sections-data.js',
  'experience-room.js', 'experience-appliances.js', 'experience-controls.js',
  'experience-voice.js', 'hero-galaxy.js', 'apartment-optimized.glb',
]) {
  copyFileSync(file, `dist/${file}`);
}

for (const folder of ['assets', 'node_modules/three', 'smartgang-8-switch-smart-control/dist']) {
  cpSync(folder, `dist/${folder}`, { recursive: true });
}
