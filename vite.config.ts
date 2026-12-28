/// <reference types="vitest" />
import { existsSync } from 'node:fs';
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { siteMeta } from './src/content/site';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** 由 src/content/site.ts 的 siteMeta 產生 <title>、搜尋描述與社群分享預覽 */
function siteMetaPlugin(): Plugin {
  return {
    name: 'site-meta',
    transformIndexHtml() {
      const meta = (key: 'name' | 'property', id: string, content: string): HtmlTagDescriptor => ({
        tag: 'meta',
        attrs: { [key]: id, content: escapeHtml(content) },
        injectTo: 'head',
      });
      const tags: HtmlTagDescriptor[] = [
        { tag: 'title', children: escapeHtml(siteMeta.title), injectTo: 'head' },
        meta('name', 'description', siteMeta.description),
        meta('property', 'og:type', 'website'),
        meta('property', 'og:locale', 'zh_TW'),
        meta('property', 'og:url', siteMeta.url),
        meta('property', 'og:title', siteMeta.title),
        meta('property', 'og:description', siteMeta.description),
      ];
      // 分享預覽圖：public/og-image.png（1200×630），刪掉檔案就不輸出
      if (existsSync('public/og-image.png')) {
        tags.push(
          meta('property', 'og:image', new URL('og-image.png', siteMeta.url).href),
          meta('property', 'og:image:width', '1200'),
          meta('property', 'og:image:height', '630'),
          meta('name', 'twitter:card', 'summary_large_image'),
        );
      }
      return tags;
    },
  };
}

/** 正式建置時不讀取 src/content/drafts/，避免草稿的文字與圖片被打包進公開網站 */
function excludeDrafts(): Plugin {
  return {
    name: 'exclude-drafts',
    apply: 'build',
    enforce: 'pre',
    load(id) {
      if (id.endsWith('/src/content/drafts.ts')) {
        return 'export const draftModules = {}; export const draftCovers = {};';
      }
    },
    generateBundle() {
      for (const id of this.getModuleIds()) {
        if (id.includes('/src/content/drafts/')) this.error(`草稿被打包進正式網站：${id}`);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), siteMetaPlugin(), excludeDrafts()],
  base: './',
  esbuild: {
    loader: 'tsx',
    include: /src\/.*\.[tj]sx?$|tests\/.*\.[tj]sx?$/,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.ts',
  },
});
