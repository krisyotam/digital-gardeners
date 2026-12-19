import { defineConfig } from 'astro/config';

export default defineConfig({
  vite: {
    // Keep the gallery independent of the original site's PostCSS configuration.
    css: { postcss: { plugins: [] } }
  }
});
