# Agentic Reel Automation

This repository contains the **Realtime Reel Automation Studio**, a Next.js application
that turns natural language prompts into a cinematic reel specification with
live preview, adaptive pacing and scene-level controls.

## Structure

```
agentic-automation/   # Next.js project
  ├── src/app/        # App router pages & components
  ├── public/         # Static assets
  └── package.json    # Scripts & dependencies
```

## Quick Start

```bash
cd agentic-automation
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to work with the studio.

## Deploy

Build first, then push to Vercel with the provided project name:

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9f7d4e01
```

A successful deployment resolves at `https://agentic-9f7d4e01.vercel.app`.
