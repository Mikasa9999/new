import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://your-domain.com', // 替换为你的实际域名
  integrations: [
    mdx(),
    tailwind({
      // 配置 Tailwind 以使用 src/styles/tailwind.css
      config: {
        applyBaseStyles: false,
      },
    }),
    sitemap(),
  ],
  markdown: {
    shikiConfig: {
      // 代码高亮主题
      theme: 'github-dark',
    },
  },
});