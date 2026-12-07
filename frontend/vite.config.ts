import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Le backend Laravel tourne sur http://localhost:8000 (php artisan serve).
const backend = process.env.BACKEND_URL ?? 'http://localhost:8000';

export default defineConfig(({ command }) => ({
    plugins: [react(), tailwindcss()],
    // Une fois compilés, les fichiers sont servis par Laravel sous /app/ ; en développement, à la racine.
    base: command === 'build' ? '/app/' : '/',
    resolve: {
        alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
        port: 5173,
        // En développement, Vite transmet les appels API à Laravel : même domaine, donc mêmes cookies.
        proxy: {
            '/api': backend,
            '/sanctum': backend,
            '/admin/export': backend,
        },
    },
    build: {
        outDir: '../backend/public/app',
        emptyOutDir: true,
    },
}));
