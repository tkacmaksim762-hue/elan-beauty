import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

/**
 * Link previews (Facebook, Telegram, Viber…) need the full address of the page and its preview image.
 * Puts VITE_SITE_URL (e.g. https://elan-beauty.vercel.app) in place of __SITE_URL__ in index.html.
 * Without it the addresses stay relative: the site works, only link previews may show no picture.
 */
function siteUrl(mode) {
  const site = (loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL ?? '').replace(/\/+$/, '')
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', site),
  }
}

/**
 * The home page photo is the largest thing on the first screen, but the browser would only find it after
 * the site's code has loaded and run. These <link rel="preload"> tags tell it to download the photo right away,
 * in parallel with the code: the phone crop on small screens, the wide crop from 768px (same as HeroImage.jsx).
 * Only in the production build, where the files get their final names (e.g. spa-hero-mobile-960-Dcb8wId4.webp).
 */
function preloadHeroPhoto() {
  const CROPS = [
    { name: 'mobile', media: '(max-width: 767px)' },
    { name: 'wide', media: '(min-width: 768px)' },
  ]
  return {
    name: 'preload-hero-photo',
    apply: 'build',
    transformIndexHtml(html, { bundle }) {
      return CROPS.map(({ name, media }) => {
        const pattern = new RegExp(`^assets/spa-hero-${name}-(\\d+)-.+\\.webp$`)
        const srcset = Object.keys(bundle)
          .map((file) => [file, file.match(pattern)?.[1]])
          .filter(([, width]) => width)
          .map(([file, width]) => `/${file} ${width}w`)
          .join(', ')
        return {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            type: 'image/webp',
            imagesrcset: srcset,
            imagesizes: '100vw',
            media,
            fetchpriority: 'high',
          },
          injectTo: 'head',
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), siteUrl(mode), preloadHeroPhoto()],
  resolve: {
    alias: {
      // Lets us write `@/components/...` instead of long `../../components/...` paths
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
