// Everything a client would want to change lives here.
export const site = {
  name: "Tanná",
  // International format, digits only, e.g. "2348012345678". Empty = demo mode: nothing is sent anywhere.
  whatsapp: "2348133780225",
  credit: "Concept site. Tanná is a fictional brand and the prices are sample figures.",
};

export type Pack = { id: string; name: string; kva: number; kwh: number; panels: number; from: number; line: string; runs: string[] };

/* `from` is the starting price in naira, installed. */
export const packs: Pack[] = [
  { id: "flat", name: "Flat", kva: 3.5, kwh: 5, panels: 4, from: 3_000_000, line: "For one or two rooms and a kitchen.",
    runs: ["Lights, fans and TV", "One fridge", "Laptops, phones and Wi-Fi"] },
  { id: "duplex", name: "Duplex", kva: 6, kwh: 10, panels: 8, from: 5_200_000, line: "For a family that wants to stop counting.",
    runs: ["Everything in Flat", "One inverter AC through the night", "Freezer, washing machine, pumping machine"] },
  { id: "compound", name: "Compound", kva: 12, kwh: 20, panels: 16, from: 9_800_000, line: "For big homes, shops and small offices.",
    runs: ["Everything in Duplex", "Three or more ACs", "POS, cold storage and office equipment"] },
];
