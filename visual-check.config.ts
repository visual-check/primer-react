import {defineConfig} from '@visual-check/cli'

export default defineConfig({
  clock: '2026-01-15T10:00:00Z',
  storybooks: {
    react: {dir: 'packages/react', url: 'http://127.0.0.1:6006'},
  },
})
