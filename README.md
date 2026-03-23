# ValuTrack

ValuTrack is a Next.js app for tracking the real-world value of in-game currencies across multiple games. You can add games, define currencies, record purchase packs, calculate unit costs, and run AI-assisted analysis against configurable thresholds.

## What It Does

- Track multiple games in a single dashboard.
- Add one or more currencies for each game.
- Record purchase packs with pack size, price, and purchase date.
- Calculate real-world unit cost for each currency pack.
- Define minimum and maximum unit-cost thresholds.
- Run AI-powered analysis on the latest recorded pack for a currency.
- Persist tracked data in the browser with local storage.

## Stack

- Next.js 15
- React 18
- TypeScript
- Tailwind CSS
- Radix UI
- Genkit with Google AI

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A Google AI API key for Genkit analysis features

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root. You can start from `.env.example`:

```bash
cp .env.example .env

GEMINI_API_KEY=your_api_key_here
```

Then set your real key in `.env`:

```bash
GEMINI_API_KEY=your_api_key_here
```

The app can still render without AI configuration, but AI analysis actions will fail until the key is set.

### Run the App

```bash
npm run dev
```

Open http://localhost:9002.

## Available Scripts

- `npm run dev`: Start the Next.js development server on port `9002`.
- `npm run build`: Create a production build.
- `npm run start`: Start the production server.
- `npm run lint`: Run the project's lint command.
- `npm run typecheck`: Run TypeScript type checking.
- `npm run genkit:dev`: Start the Genkit developer runtime.
- `npm run genkit:watch`: Start the Genkit developer runtime in watch mode.

## How AI Analysis Works

ValuTrack uses a Genkit flow in `src/ai/flows/currency-value-analysis.ts` to analyze the latest purchase-pack data for a currency.

Each analysis request includes:

- game name
- currency name
- latest purchase price
- calculated unit cost
- date added
- optional minimum threshold
- optional maximum threshold
- optional time interval in days

The generated result is stored alongside the currency entry and displayed in the UI as the latest analysis result.

## Data Storage

Tracked data is stored in browser local storage under the key `valu-track-games`.

That means:

- data is local to the browser profile on the current machine
- data is not shared across devices
- clearing browser storage removes the tracked games and analysis history

## Project Structure

```text
src/
  app/                  Next.js app router entrypoints
  ai/                   Genkit configuration and analysis flow
  components/           Dashboard, dialogs, cards, and UI primitives
  hooks/                Reusable client hooks, including local storage
  lib/                  Shared types and utilities
docs/
  blueprint.md          Original product blueprint
```

## Deployment

This repository includes `apphosting.yaml` for Firebase App Hosting configuration.

Before deploying, make sure the deployment environment includes the same AI credentials required for local development.

## Notes

- The current app is client-side for tracked data persistence.
- AI analysis depends on the most recent recorded purchase pack for each currency.
- If no purchase pack exists for a currency, analysis is blocked until one is added.
