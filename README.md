# Tanná Solar

A concept website for a fictional Nigerian solar brand. Scrolling plays a film, a calculator works out the system you need, and the quote form opens WhatsApp.

**Live site:** https://tanna-solar.vercel.app

> Tanná is not a real company, and the prices are sample figures.

## Features

- **Scroll film:** a 400-frame Blender render plays forwards and backwards as you scroll, with a separate version for phones.
- **System calculator:** choose your appliances to see the inverter size, battery and number of panels you need, and the package that fits.
- **Quote form:** checks the name, Nigerian phone number and state, then prepares a WhatsApp message that includes the chosen appliances.

## How it works

- Frames are packed into sprite sheets of nine and drawn on an HTML canvas.
- The first sheets load before the film starts. The rest load in the background, nearest to the reader first.
- Only the sheets near the current frame stay in memory. If a frame is not ready, the closest one shows, so the film never goes blank.

## Built with

Next.js 16, React 19, TypeScript, GSAP ScrollTrigger, Lenis and the Canvas API. The film was made in Blender.

## Run it on your computer

You need Node.js 22 or newer.

```bash
git clone https://github.com/codekid-cyber1/tanna-solar.git
cd tanna-solar
npm install
npm run dev
```

Open http://localhost:3000.

## Change things

| File | What you can change |
|---|---|
| `lib/site.ts` | Brand name, WhatsApp number, packages and prices |
| `lib/sizing.ts` | Appliance wattages and the calculator's rules |
| `components/Film.tsx` | Words over the film, and how much scrolling each part gets |
| `app/globals.css` | Colours and layout |

If you leave the WhatsApp number empty, the form shows the message without sending it anywhere.

To use your own film, render PNG frames named `f0001.png`, `f0002.png` and so on, then run one of these:

```bash
npm run frames -- wide "path/to/frames" 1280   # computers, 16:9
npm run frames -- tall "path/to/frames" 720    # phones, 1:2
```

## Author

Built by [Abdulmujeeb Awodi](https://codekid-dev.vercel.app).
