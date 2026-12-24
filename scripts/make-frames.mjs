// Packs rendered frames (f0001.png, f0002.png …) into sprite sheets the site can scrub.
// npm run frames -- wide "C:/Users/you/3D Objects/solar_frames" 1280   (computers, 16:9)
// npm run frames -- tall "C:/Users/you/3D Objects/solar_tall" 720      (phones, 1:2)
import sharp from "sharp";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const [kind, src, widthArg] = process.argv.slice(2);
if (!src || !["wide", "tall"].includes(kind)) { console.error('Usage: npm run frames -- wide|tall "<folder of PNG frames>" [width]'); process.exit(1); }

const w = Number(widthArg ?? (kind === "tall" ? 720 : 1280));
const h = kind === "tall" ? w * 2 : Math.round((w * 9) / 16);
const grid = 3;
const files = (await readdir(src)).filter((f) => /^f\d+\.png$/.test(f)).sort();
if (!files.length) { console.error("No frames like f0001.png found in", src); process.exit(1); }

const num = (f) => Number(f.slice(1, -4));
const step = files.length > 1 ? num(files[1]) - num(files[0]) : 1; // 2 = every second frame (a draft)
if (num(files[0]) !== 1 || files.some((f, i) => num(f) !== 1 + i * step)) { console.error("Some frames are missing in", src); process.exit(1); }

const out = path.resolve("public/film", kind);
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const per = grid * grid;
const sheets = Math.ceil(files.length / per);
for (let s = 0; s < sheets; s++) {
  const batch = files.slice(s * per, s * per + per);
  const tiles = await Promise.all(batch.map(async (f, i) => ({
    input: await sharp(path.join(src, f)).resize(w, h, { fit: "cover" }).toBuffer(),
    left: (i % grid) * w,
    top: Math.floor(i / grid) * h,
  })));
  const name = `sheet-${String(s).padStart(3, "0")}.webp`;
  await sharp({ create: { width: w * grid, height: h * Math.ceil(batch.length / grid), channels: 3, background: "#000" } })
    .composite(tiles).webp({ quality: 72, effort: 4 }).toFile(path.join(out, name));
  console.log(name, `${s + 1}/${sheets}`);
}
const meta = JSON.parse(await readFile("lib/film.json", "utf8"));
meta[kind] = { count: files.length, step, grid, width: w, height: h, sheets };
await writeFile("lib/film.json", JSON.stringify(meta, null, 2) + "\n");
console.log("Done:", files.length, "frames");
