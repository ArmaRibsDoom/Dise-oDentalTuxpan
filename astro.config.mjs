import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Dirección pública. Si el consultorio compra un dominio, cámbiala aquí.
  site: 'https://armaribsdoom.github.io',
  vite: { plugins: [tailwindcss()] },
});
