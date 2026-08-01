<div align="center">
<img width="1200" height="475" alt="SocialPulse Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# SocialPulse: Strategist & Studio

SocialPulse is an open-source full-stack AI platform designed to help marketing teams and content creators generate strategic social media campaigns and high-fidelity video ads.

This project includes:

- AI-driven social media strategy generation using Gemini
- High-fidelity video ad creation with Veo
- A modern admin dashboard for analytics and usage monitoring
- A Vite-powered web SPA, plus separate web and mobile package scaffolds

> Note: This repository includes the main Vite SPA, a Next.js web package, and an Expo mobile package.

## Key Features

- Brand and campaign input form with prompt engineering for social strategy
- Generated output includes campaign name, audience, key message, video script, platform captions, hashtags, and video prompt
- High-fidelity video generation workflow with progress polling and preview playback
- API key guard for Gemini / Veo access and paid project validation
- Admin dashboard with usage stats, activity feed, and system status
- Express + Vite dev server for local SPA development

## Repository Structure

- `server.ts` - Express server with Vite middleware for local development and static production serving
- `src/` - Main SPA source code
  - `components/` - UI components: `SocialStrategist`, `AdminDashboard`, `ApiKeyGuard`
  - `services/` - AI integration services for strategy and video generation
  - `lib/` - shared helpers, API key access, prompt utilities
  - `types.ts` - shared TypeScript model definitions
- `web/` - Next.js web package for deployable web app frontend
- `mobile/` - Expo-based mobile app package
- `metadata.json` - AI Studio metadata and app description

## Prerequisites

- Node.js 20+ recommended
- npm installed
- Gemini API key with access to video generation features
- Veo API access through the Gemini API key / Google GenAI SDK

## Setup

1. Install root dependencies:
   ```bash
   npm install
   ```

2. Create a local environment file if needed:
   - `.env.local` or your preferred env loader file
   - Add your API key(s):
     ```bash
     GEMINI_API_KEY=your_gemini_api_key_here
     ```

3. Optional: if your deployment or local environment uses a separate key variable for video generation, set:
   ```bash
   API_KEY=your_gemini_api_key_here
   ```

## Run Locally

Start the local development server:

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Build & Production

Build the SPA assets:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

This serves the compiled `dist` directory through the Express server.

## Project Scripts

- `npm run dev` - starts Vite + Express in development mode
- `npm run build` - builds the frontend assets
- `npm start` - runs the `server.ts` in production mode
- `npm run clean` - removes `dist`
- `npm run lint` - runs TypeScript type checking

## AI Integrations

### Strategy generation

The strategy service calls Gemini with a structured prompt and JSON schema. It returns:

- `campaignName`
- `targetAudience`
- `keyMessage`
- `videoScript`
- `platformStrategies`
- `videoAdPrompt`

### Video generation

The video service uses Veo generation via the Google GenAI SDK.
It polls the operation state until the video is ready, then downloads the generated asset.

## Deployment Notes

- Ensure the environment exposes `GEMINI_API_KEY` or `API_KEY` for runtime requests
- In production, the Express server serves the static `dist` build
- If deploying the `web/` package separately, follow Next.js deployment best practices
- The `mobile/` package is configured for Expo and can be launched with `npm start` inside `mobile/`

## Mobile & Web Packages

### `web/`

A separate Next.js frontend package with its own UI, Prisma setup, and API routes.
Use this folder for web-specific deployment or a server-rendered experience.

### `mobile/`

An Expo app scaffold ready for mobile usage. It can connect to the same backend services and AI workflows.

## Troubleshooting

- If the app cannot access Gemini, verify `GEMINI_API_KEY` is set and valid
- If video generation fails, confirm your paid Google Cloud project has Veo access
- Use browser developer tools to inspect API requests and client-side errors

## Author

Created by Kafeero Proferious, a Year 2 Software Engineering student at Kampala International University.

- Email: profy256@gmail.com

## License

This project is released under the MIT License.

See the [LICENSE](LICENSE) file for details.
