# Yahaya Himrat — A Birthday Experience

A bespoke, interactive birthday surprise website dedicated to **Yahaya Himrat**.

## Design Direction & Extracted Palette

Every colour, texture, and flourish in this experience was drawn directly from the three photographs in `public/images/`:

| Swatch | Hex | Source in Photographs |
| --- | --- | --- |
| **Obsidian Shawl** | `#09040E` | Matte draped black scarf/shawl |
| **Imperial Amethyst** | `#941CB0` | Hand-dyed purple Adire gown & headwrap |
| **Orchid Halo** | `#CE67E6` | Luminous circular tie-dye resist rings |
| **22k Sovereign Gold** | `#E6B74B` | Sculpted gold drop earrings & wristwatch |
| **Pearl Lilac** | `#FAF5FD` | Bright resist-dyed silk highlights |

Subtle concentric Adire ring motifs appear as background textures and rotating portrait halos, celebrating her attire while showcasing all three original photographs (`himrat-1.jpg`, `himrat-2.jpg`, `himrat-3.jpg`).

## Experience Flow

- **Opening Surprise Screen** — Greets Yahaya Himrat with *"A special little world was created just for you, Yahaya Himrat. Are you ready? ❤️"* and an animated **"Open Your Surprise"** button. Clicking triggers a cinematic transition, royal-palette confetti bursts, floating hearts and sparkles, an animated entrance of her smiling portrait, and a glowing birthday cake celebration before smoothly entering the main landing page.
- **Hero Section** — Features `"Happy Birthday, Yahaya Himrat"`, arched 3D-tilt portrait framing, fluttering butterflies, outfit-extracted colour swatches, and interactive surprise controls.
- **Interactive Birthday Cake & Cinematic Portrait Sequence** — Blow out the glowing candles to make a wish and enjoy an animated masked sequence across all three photographs.
- **Curated Portrait Showcase** — Asymmetric parallax gallery with 3D mouse-tracking tilt, fullscreen keyboard-accessible lightbox, and an interactive plush teddy bear holding a birthday gift.
- **Personal Birthday Letter ("A Little Something From My Heart ❤️")** — Embossed royal stationery keepsake featuring the complete heartfelt birthday letter.
- **Final Celebration ("Keep Shining, Beautiful.")** — Closing tribute with her radiant portrait, floating glossy balloons, butterflies, confetti release, and an option to replay the opening surprise.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

This project includes `vercel.json` pre-configured for Vite static deployment and long-lived caching for local portraits.

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your repository (Vercel automatically detects Vite: build command `npm run build`, output directory `dist`).
4. Click **Deploy**.

Alternatively, deploy directly from the CLI:

```bash
npx vercel --prod
```
