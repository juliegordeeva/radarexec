import { build } from 'vite';
process.env.BUREAU_BUILD_TIME=String(Date.now());
await build();
await import('./prerender.mjs');
