import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://conexaoeducativa.com.br',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
