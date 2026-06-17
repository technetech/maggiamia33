import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        home: resolve(__dirname, 'home.html'),
        biblioteca: resolve(__dirname, 'biblioteca.html'),
        descubrir: resolve(__dirname, 'descubrir.html'),
      },
    },
  },
})
