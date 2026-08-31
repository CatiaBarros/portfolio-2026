import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Só em dev: serve o index.html de subpastas de /static para URLs de diretório
 * (ex.: /ffms/material-de-apoio/), tal como o GitHub Pages faz em produção.
 * O servidor de dev do Vite não o faz por omissão, o que dava 404 nesses URLs.
 */
function staticIndexFallback() {
  return {
    name: 'static-index-fallback',
    apply: 'serve' as const,
    configureServer(server: import('vite').ViteDevServer) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url;
        if (url && !url.includes('..')) {
          const [path, query] = url.split('?');
          if (path.endsWith('/')) {
            const file = join('static', path, 'index.html');
            if (existsSync(file)) {
              req.url = path + 'index.html' + (query ? '?' + query : '');
            }
          }
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [staticIndexFallback(), sveltekit()]
});
