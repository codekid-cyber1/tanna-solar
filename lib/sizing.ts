import { packs, type Pack } from "./site";

// watts: typical draw. day / night: hours actually drawing power in each part of a day.
export const appliances = [
  { id: "bulb", name: "LED bulbs", watts: 10, day: 1, night: 6, start: 6 },
  { id: "fan", name: "Fans", watts: 70, day: 5, night: 9, start: 3 },
  { id: "tv", name: "TV and decoder", watts: 110, day: 2, night: 4, start: 1 },
  { id: "fridge", name: "Fridge", watts: 150, day: 4, night: 4, start: 1 },
  { id: "freezer", name: "Chest freezer", watts: 200, day: 5, night: 5, start: 0 },
  { id: "laptop", name: "Laptops", watts: 65, day: 4, night: 2, start: 2 },
  { id: "ac", name: "1 HP inverter AC", watts: 800, day: 2, night: 5, start: 0 },
  { id: "pump", name: "Pumping machine", watts: 750, day: 0.5, night: 0, start: 0 },
  { id: "washer", name: "Washing machine", watts: 500, day: 0.5, night: 0, start: 0 },
] as const;

export type Counts = Record<string, number>;
export const startCounts: Counts = Object.fromEntries(appliances.map((a) => [a.id, a.start]));

const SUN_HOURS = 4.5;   // usable full-sun hours a day
const SYSTEM_LOSS = 0.75; // heat, dust, wiring, conversion
const PANEL_WATTS = 550;
const DEPTH = 0.9;        // how much of a lithium battery is used each night

export type Result = { kva: number; kwh: number; panels: number; pack: Pack | null };

export function size(counts: Counts): Result {
  let load = 0, day = 0, night = 0;
  for (const a of appliances) {
    const n = counts[a.id] ?? 0;
    load += n * a.watts;
    day += n * a.watts * a.day;
    night += n * a.watts * a.night;
  }
  // 25% headroom, 0.8 power factor
  const kva = Math.ceil(((load * 1.25) / 0.8 / 1000) * 2) / 2;
  const kwh = Math.ceil((night / 1000 / DEPTH) * 2) / 2;
  const panels = Math.ceil((day + night / DEPTH) / (SUN_HOURS * SYSTEM_LOSS * PANEL_WATTS));
  const pack = load === 0 ? null : packs.find((p) => p.kva >= kva && p.kwh >= kwh && p.panels >= panels) ?? null;
  return { kva, kwh, panels, pack };
}
