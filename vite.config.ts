import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' = relative assets: works on user.github.io/repo/ AND on a custom domain.
// To force an absolute base, build with: VITE_BASE=/my-repo/ npm run build
export default defineConfig({
  base: (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.VITE_BASE ?? './',
  plugins: [react()],
});
