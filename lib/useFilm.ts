import films from "./film.json";

export type Kind = keyof typeof films;
const KEEP = 2; // decoded sheets kept in memory either side of the current one

/* When a screen is shorter than the film, how much of the cut comes off the top (0) or bottom (1). */
const LIFT: Record<Kind, number> = { wide: 0.5, tall: 0.35 };

/** Loads the sprite sheets, keeps only nearby ones decoded, and draws any frame to a canvas. */
export function createFilm(canvas: HTMLCanvasElement, kind: Kind, onProgress: (p: number) => void) {
  const film = films[kind];
  const PER = film.grid * film.grid;
  const ctx = canvas.getContext("2d", { alpha: false })!;
  const blobs: (Blob | undefined)[] = [];
  const maps = new Map<number, ImageBitmap>();
  const pending = new Set<number>();
  let frame = 1, focus = 0.5, dead = false;

  const url = (s: number) => `film/${kind}/sheet-${String(s).padStart(3, "0")}.webp`;

  async function decode(s: number) {
    if (dead || maps.has(s) || pending.has(s) || !blobs[s]) return;
    pending.add(s);
    try {
      const bmp = await createImageBitmap(blobs[s]!);
      if (dead) return bmp.close();
      maps.set(s, bmp);
      if (s === sheetOf(frame)) draw();
    } finally { pending.delete(s); }
  }
  const sheetOf = (f: number) => Math.floor((f - 1) / PER);

  function nearest(f: number) {
    // exact frame if decoded, else the closest frame we do have, so the film never blanks
    if (maps.has(sheetOf(f))) return f;
    let best = 0, gap = Infinity;
    for (const s of maps.keys()) for (const c of [s * PER + 1, Math.min(film.count, (s + 1) * PER)])
      if (Math.abs(c - f) < gap) { gap = Math.abs(c - f); best = c; }
    return best;
  }

  function draw() {
    const f = nearest(frame);
    if (!f) return;
    const bmp = maps.get(sheetOf(f))!;
    const i = (f - 1) % PER;
    const cw = canvas.width, ch = canvas.height;
    const scale = Math.max(cw / film.width, ch / film.height);
    const sw = cw / scale, sh = ch / scale;
    const sx = Math.max(0, Math.min(film.width - sw, film.width * focus - sw / 2));
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bmp, (i % film.grid) * film.width + sx, Math.floor(i / film.grid) * film.height + (film.height - sh) * LIFT[kind], sw, sh, 0, 0, cw, ch);
  }

  function show(f: number, fx: number) {
    frame = Math.max(1, Math.min(film.count, Math.floor((Math.round(f) - 1) / film.step) + 1));
    focus = fx;
    const s = sheetOf(frame);
    for (let d = 0; d <= KEEP; d++) { decode(s + d); if (d) decode(s - d); }
    for (const [k, b] of maps) if (Math.abs(k - s) > KEEP) { b.close(); maps.delete(k); }
    draw();
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    draw();
  }

  async function load() {
    const first = Math.min(3, film.sheets);
    let done = 0;
    const get = async (s: number) => { const r = await fetch(url(s)); if (!r.ok) throw new Error(`Film sheet ${s}: ${r.status}`); blobs[s] = await r.blob(); };
    await Promise.all(Array.from({ length: first }, (_, s) => get(s).then(() => onProgress(++done / first))));
    await decode(0);
    // the rest arrives behind the first scene, nearest to the reader first; a dropped connection is retried
    const waiting = new Set(Array.from({ length: film.sheets - first }, (_, i) => first + i));
    const cost = (s: number) => { const d = s - sheetOf(frame); return d >= 0 ? d : -2 * d; };
    const worker = async () => {
      let fails = 0;
      while (waiting.size && !dead) {
        const s = [...waiting].reduce((a, b) => (cost(b) < cost(a) ? b : a));
        waiting.delete(s);
        try { await get(s); fails = 0; if (Math.abs(s - sheetOf(frame)) <= KEEP) decode(s); }
        catch { waiting.add(s); await new Promise((r) => setTimeout(r, Math.min(8000, 500 * 2 ** fails++))); }
      }
    };
    for (let i = 0; i < 3; i++) worker();
  }

  return { load, show, resize, destroy() { dead = true; maps.forEach((b) => b.close()); maps.clear(); } };
}
