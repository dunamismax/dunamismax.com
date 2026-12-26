import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// SvelteKit 3 reads its configuration here (svelte.config.js is no longer used).
export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter({ pages: 'dist', assets: 'dist' }),
      prerender: { handleHttpError: 'fail', handleMissingId: 'fail' }
    })
  ],
  server: { host: '127.0.0.1', port: 8000 }
});
