// One-line entry: print entry.txt (the router's excuse) to stdout.
import { readFileSync } from 'node:fs';
console.log(readFileSync(new URL('./entry.txt', import.meta.url), 'utf8').trim());
