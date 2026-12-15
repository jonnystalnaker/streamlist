import { writeFile, readFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';
import { pages } from '../src/data/pages.js';

const template = await readFile('dist/index.html', 'utf8');
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  for (const [location, page] of Object.entries(pages)) {
    const markup = renderToString(createElement(StaticRouter, { location }, createElement(App)));
    const html = template
      .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
      .replaceAll(pages['/'].title, page.title)
      .replaceAll(pages['/'].description, page.description);
    await writeFile(`dist${location === '/' ? '/index' : location}.html`, html);
  }
} finally {
  await vite.close();
}
