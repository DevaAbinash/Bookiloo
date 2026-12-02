# Bookiloo

Educational resource-sharing interactive prototype for Sri Lankan students. Rebranded from the existing EduShare Lovable source. Uses React, TanStack Start, Vite and Tailwind. No Supabase credentials required for this demo.

## Run locally (Windows / PowerShell)

Extract this archive into a path without apostrophes (e.g. C:\Devz\BookilooV2), open the Bookiloo folder containing `package.json` in VS Code, then open Terminal > New Terminal.

```powershell
npm install
npm run dev
```

Open the Local URL printed by Vite (usually http://localhost:5173 or another port shown in the terminal).

## Checks

```powershell
npm test
npm run build
```

The existing prototype uses localStorage and IndexedDB, not a shared cloud database. Existing storage identifiers have been retained to avoid losing browser-local data when updating the same origin. Authentication, moderation and ranking are demonstrations only. V2 uses a red-and-charcoal dark-first theme, a recolored original book symbol, and responsive CSS-column masonry resource cards. Light mode remains available. Existing demo content and actions are preserved; an existing theme preference is reset to dark once on the first V2 visit.

Original live demo (not updated by this archive): https://screenshot-to-spark-1884.lovable.app/

Deployment requires a compatible TanStack Start hosting environment and a successful build. No deployment or GitHub push has been performed.

## V2 update notes

No dependencies or routes were added. The original logo image is retained as a reference asset. Build and browser tests must be run locally; the packaging environment could not reach npm.
