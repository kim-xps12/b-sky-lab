import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import tailwind from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeExternalLinks from 'rehype-external-links';

export default defineConfig({
  site: 'https://kim-xps12.github.io',
  base: '/b-sky-lab',
  vite: { css: { postcss: { plugins: [tailwind(), autoprefixer()] } } },
  build: {
    format: 'file',
  },
  markdown: {
    shikiConfig: {
      theme: 'css-variables',
      wrap: false,
    },
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        [rehypeKatex, { strict: false }],
        [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
      ],
    }),
  },
});
