# MEMO-DECK

Offline-first spaced-repetition flashcard and study studio.

## Status

Initial repository bootstrap. The application is being built against the project specification in the initial build brief. No sample decks or cards are bundled; the local library starts empty.

## Stack

- Svelte 5 + Vite, authored in JavaScript
- IndexedDB local vault (exactly five stores: `decks`, `cards`, `reviewLog`, `media`, `vaultState`)
- Capacitor Android shell
- Optional, separately deployed Python sync service (disabled unless explicitly configured)

## Development

```sh
npm ci
npm run dev
npm run build
npm test
```

## Privacy

The app is local-first. It does not require an account, analytics, or cloud sync. Sync is opt-in and is not configured by default. IndexedDB data is local to the browser/app profile and is not encrypted at rest by this application.
