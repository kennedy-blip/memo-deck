import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const forbidden=/\\.(?:ts|tsx|mts|cts|d\\.ts)$/;
function walk(dir){for(const name of readdirSync(dir)){if(['.git','node_modules','dist'].includes(name))continue;const p=join(dir,name);if(statSync(p).isDirectory())walk(p);else{if(forbidden.test(name)||name==='tsconfig.json')throw new Error('Forbidden TypeScript file: '+p);if(/\\.(?:svelte|html)$/.test(name)&&/lang\\s*=\\s*["']ts["']/.test(readFileSync(p,'utf8')))throw new Error('TypeScript script block: '+p);}}}
walk('.');console.log('0.0% authored TypeScript: file gate passed.');
