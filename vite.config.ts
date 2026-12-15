import path from 'node:path'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const basePath = process.env.BASE_PATH // Set in mise.toml [env], the single source of truth for env vars.
if (!basePath)
  throw new Error('BASE_PATH is not set. Run commands through mise, e.g. `mise run dev`.')

export default defineConfig({
  base: basePath,
  plugins: [tailwindcss(), svelte()],
  resolve: {
    alias: {
      $lib: path.resolve('./src/lib'),
    },
  },
})
