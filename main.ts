import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const [n] = readdirSync(process.env.MAKEFUN_INPUT_DIR);
writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + n.slice(0, -2) + 'out', readFileSync(process.env.MAKEFUN_INPUT_DIR + '/' + n, 'utf8').replace(/\d+\n|(.)\1*/g, (s, c) => s.length + c || ''));