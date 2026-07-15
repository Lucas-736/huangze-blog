import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// 自定义域名：DNSHE → tomdevid736.de5.net → Vercel
// https://astro.build/config
export default defineConfig({
  site: 'https://tomdevid736.de5.net',
  integrations: [mdx(), sitemap(), tailwind()]
});
