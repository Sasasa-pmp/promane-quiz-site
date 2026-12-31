import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://promane-quiz-site.promane-quiz-jp.workers.dev',
  integrations: [sitemap()],
});
