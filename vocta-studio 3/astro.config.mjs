import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change this to your real domain before deploying for correct SEO URLs
export default defineConfig({
  site: 'https://voctastudio.ro',
  integrations: [sitemap()],
});
