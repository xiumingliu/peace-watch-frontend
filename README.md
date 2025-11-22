# Peace Watch Frontend

An interactive Next.js + Tailwind app for visualizing global risk signals and analyst chat.

## Features
- World map with severity-scaled markers and hover details
- Signal cards summarizing high-priority events and sources
- Analyst chat sidebar with prompt area (stubbed for now)
- Tailwind-powered UI with gradient background and cards
- TypeScript-first structure with reusable components and dummy data

## Getting started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000.

## Project structure
- `src/app` – Next.js app router entry, layout, and page
- `src/components` – UI building blocks (`map`, `layout`, `SignalCard`, `ChatPanel`, `SourceList`)
- `src/data` – Dummy signals and chat history
- `src/types` – Shared TypeScript models
- `.devcontainer` – VS Code devcontainer definition

## Notes
- Map rendering uses `react-simple-maps` with world-atlas topology; markers are generated from dummy data and sized by affected population.
- Chat input currently clears the form without sending; wire it to the backend when ready.

## Future hooks
- Connect chat form to backend endpoint
- Replace dummy data with real feeds and WebSocket updates
- Add auth and user-scoped views
