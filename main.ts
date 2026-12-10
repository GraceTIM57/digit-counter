import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const name = readdirSync(inDir)[0];
const buf = readFileSync(`${inDir}/${name}`);

const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
for (let i = 0; i < buf.length; i++) {
  const b = buf[i] - 48;
  if ((b >>> 0) < 10) counts[b]++;
}

let out = "";
for (let d = 0; d < 10; d++) out += `${d} ${counts[d]}\n`;
writeFileSync(`${outDir}/${name.slice(0, -3)}.out`, out);
