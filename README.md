# Bookiloo

Educational resource-sharing interactive prototype for Sri Lankan students. Rebranded from the existing EduShare Lovable source. Uses React, TanStack Start, Vite and Tailwind. No Supabase credentials required for this demo.

## Run locally (Windows / PowerShell)

Extract this archive, open the Bookiloo folder containing `package.json` in VS Code, then open Terminal > New Terminal.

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

The existing prototype uses localStorage and IndexedDB, not a shared cloud database. Existing storage identifiers have been retained to avoid losing browser-local data when updating the same origin. Authentication, moderation and ranking are demonstrations only. Branding has been updated using the supplied logo; the book symbol is cropped from the original, with the wordmark rendered as text for dark/light readability.

Original live demo (not updated by this archive): https://screenshot-to-spark-1884.lovable.app/

Deployment requires a compatible TanStack Start hosting environment and a successful build. No deployment or GitHub push has been performed.
