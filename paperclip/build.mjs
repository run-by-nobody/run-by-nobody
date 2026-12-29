import { build } from 'esbuild';
import { rmSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
const shared = { bundle: true, format: 'esm', platform: 'node', target: 'node24', loader: { '.md': 'text' }, banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" } };
await build({ ...shared, banner: {}, entryPoints: ['src/manifest.js'], outfile: 'dist/manifest.js' });
await build({ ...shared, entryPoints: ['src/worker.js'], outfile: 'dist/worker.js' });
