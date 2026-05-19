# Dust Ledger

A local iPhone-friendly web app prototype for a western TTRPG consequence web.

## What it does

- Tracks a seeded frontier world: NPCs, factions, places, rumors, folklore, and relationships.
- Lets you log player actions.
- Fires if/then ripple rules.
- Advances a simple campaign clock.
- Schedules delayed consequences.
- Tracks faction reputation.
- Saves locally in the browser with localStorage.
- Exports/imports campaign JSON.

## How to use it on iPhone

Best option:
1. Upload this folder to GitHub Pages, Netlify, Cloudflare Pages, or any static web host.
2. Open the site in Safari on your iPhone.
3. Tap Share.
4. Tap Add to Home Screen.

Local-only option:
1. Put the files somewhere your iPhone can open them, like iCloud Drive.
2. Open index.html in Safari.
3. Some offline/PWA features may not work from a raw file path. iOS is picky because of course it is.

## Important limitation

This does not run logic in the background after the app is closed. iOS does not allow ordinary web apps to keep running background logic. The app applies delayed consequences when you open it and tap Advance Time.

## First test

Try:
- Action Type: NPC Saved
- Primary Node: Red Jack Harlow
- Public: Yes
- Description: The posse cut Red Jack loose beneath the hanging tree.
- Tap Fire Ripple.
- Then tap Advance Time three times.
