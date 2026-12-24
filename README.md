# Tanná Solar

A concept site for a fictional solar brand. Next.js, TypeScript, GSAP and Lenis. The film is a Blender render, scrubbed by scroll.

## Run it
1. Install Node.js 20.9 or newer.
2. `npm install`
3. `npm run dev`, then open http://localhost:3000

## The film
The finished film is already in `public/film`: a wide one for computers and a tall one for phones. **You don't need to rebuild it.**

The raw frames in `3D Objects` still have small faults (dark spots, a white flash on the screen, floor flicker) that were repaired by hand in the finished film. Rebuilding from them would bring those faults back.

If you render a new film one day, put 400 frames named f0001.png to f0400.png in a folder and run:

    npm run frames -- wide "C:/path/to/wide-frames" 1280
    npm run frames -- tall "C:/path/to/tall-frames" 720

## Change things
- `lib/site.ts`: brand name, WhatsApp number, systems and prices.
- `lib/sizing.ts`: appliance wattages and the sizing rules.
- `components/Film.tsx`: words over the film, and how much scroll each part gets.
- `app/globals.css`: colours and layout.

The quote form opens WhatsApp with the message typed in. The number is in `lib/site.ts`.

## Put it online
Push to GitHub and import it on vercel.com. For a plain static folder, run a build with `EXPORT=1` set; the site lands in `out`.
