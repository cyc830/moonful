# Moonful 月月有余 · V0.2

Offline-first reverse budgeting. No backend, analytics or external dependencies.

## Deploy
Upload index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png to the root of a public GitHub repository. In Settings → Pages choose Deploy from a branch → main → / (root). Visit the HTTPS URL, allow the first offline cache to finish, then install from your browser.

## Data
Your records are stored in IndexedDB on the device, not GitHub. Each browser and website origin has its own data. Do not upload JSON backups to the public repository. Export regularly; use JSON restore to migrate from V0.1 or to another device. Browser storage may be cleared. No encryption or synchronization. Demo values are fictional.

## Updating
Keep the same URL; replace app files and increment the cache version in sw.js for every release. Export a backup before updates. Test in airplane mode after installation.
