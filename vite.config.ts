import { rename, rm } from 'node:fs/promises'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  ssgOptions: {
    // Writes /hr/index.html and /projects/<slug>/index.html, so a static host
    // serves every page from its own folder.
    dirStyle: 'nested',
    formatting: 'none',
    // The "/404" route is rendered to 404/index.html; move it to 404.html,
    // the usual name for a static host's error document.
    async onFinished() {
      await rename('dist/404/index.html', 'dist/404.html')
      await rm('dist/404', { recursive: true })
    },
  },
})
