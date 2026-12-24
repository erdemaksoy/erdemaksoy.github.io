import { defineConfig } from 'vite';
import { content, site } from './src/content.js';
import { render, renderHead } from './src/template.js';

// Her dil için HTML derleme sırasında üretilir: arama motorları ve
// JavaScript'i kapalı ziyaretçiler de tüm metni görür.
const pages = () => ({
  name: 'render-pages',
  transformIndexHtml: {
    order: 'pre',
    handler(html, ctx) {
      const lang = ctx.path.includes('/en/') ? 'en' : 'tr';
      const root = lang === 'en' ? '../' : './';
      return html
        .replace('<!--head-->', renderHead(content[lang], lang, site))
        .replace('<!--app-->', render(content[lang], lang, root));
    },
  },
  handleHotUpdate({ file, server }) {
    if (file.endsWith('content.js') || file.endsWith('template.js')) server.restart();
  },
});

export default defineConfig({
  base: './',
  plugins: [pages()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
    rollupOptions: { input: { main: 'index.html', en: 'en/index.html' } },
  },
});
