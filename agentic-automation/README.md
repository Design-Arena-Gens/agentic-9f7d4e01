# Realtime Reel Automation Studio

Design cinematic social reels that assemble themselves in real time. Describe the mood or storyline you need and the studio instantly generates a structured timeline with adaptive pacing, overlays and visual direction.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore the studio.

## Highlights

- 🔁 **Realtime preview** that animates scene pacing and overlays as you tweak inputs.
- ✨ **Automated scene synthesis** from freeform prompts plus curated concept seeds.
- 🎛️ **Hands-on editor** to retime beats, duplicate scenes and fine-tune overlays.
- 🌌 **Cinematic UI** with ambient feedback to reinforce the automation aesthetic.

## Scripts

| Command        | Purpose                               |
| -------------- | ------------------------------------- |
| `npm run dev`  | Launch the development server         |
| `npm run lint` | Run ESLint with the project config    |
| `npm run build`| Create an optimized production build  |
| `npm start`    | Serve the build output locally        |

## Deploying

The project is tuned for Vercel. Build locally first, then deploy with the Vercel CLI:

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9f7d4e01
```

After deploy, verify the production domain: `https://agentic-9f7d4e01.vercel.app`.
