import { build } from 'esbuild';
const dev = process.argv.includes('--dev');
await build({ entryPoints: ['src/app.js'], bundle: true, format: 'esm', target: 'es2022', minify: !dev, outfile: 'public/app.js', define: { DEV: String(dev) }, charset: 'utf8', logLevel: 'warning' });
console.log(dev ? 'בנייה לבדיקות' : 'בנייה לייצור');
