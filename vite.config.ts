import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The public website. Every page is prerendered to plain HTML at build
// time, so it can be hosted as files (Cloudflare Pages, Coolify static).
export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // Menu links such as /features#stock are places on a page, not pages.
      prerender: { enabled: true, crawlLinks: true, failOnError: true, filter: ({ path }) => !path.includes('#') },
    }),
    viteReact(),
  ],
})
