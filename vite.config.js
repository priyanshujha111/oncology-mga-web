import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// A web font only starts downloading once text that uses it is on screen. This site renders all of
// its text with JS, so Sora used to arrive after the first paint and the text reflowed when it
// swapped in (a layout shift Lighthouse flagged on the About page). Preloading the main (latin) file
// from index.html starts the download in parallel with the JS instead. The file name is hashed at
// build time, so the tag is added here, from the finished bundle. latin-ext is left to load on demand.
function preloadSoraFont() {
  return {
    name: 'preload-sora-font',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const font = Object.keys(ctx.bundle ?? {}).find((file) => /sora-latin-wght-normal-.*\.woff2$/.test(file))
        if (!font) return html
        return [
          {
            tag: 'link',
            attrs: { rel: 'preload', href: `/${font}`, as: 'font', type: 'font/woff2', crossorigin: '' },
            injectTo: 'head',
          },
        ]
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadSoraFont()],
})
