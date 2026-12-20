# Moonful 月月有余 · V0.4

Offline-first reverse budgeting. No backend, analytics or external dependencies.

## Update from V0.3 (keep your data)

1. In the installed Moonful app: 设置 → 数据与隐私 → 完整备份（JSON） → 导出. Save the backup privately; never upload it to GitHub.
2. Use the same cyc830/moonful repository and main branch. Replace **index.html and sw.js** at the repository root in the same commit. Icons and manifest are unchanged. README.md can also be replaced.
3. Click Commit changes and wait for GitHub Pages deployment on the Actions tab. Open the same installed app online at https://cyc830.github.io/moonful/ and accept 新版本 · 点击更新 when offered. If needed close other Moonful windows, then reopen online.
4. Verify V0.4 under 设置, and check existing transactions, roommate balance and funds. Do not clear site data, reinstall, reset, or create a new ledger if the app appears empty. Check the existing URL/profile and restore your backup if necessary.

Database name (moonful-ledger), store (ledger), state key, schema version (1) and financial calculation functions remain unchanged. V0.3 and V0.2 JSON backups remain compatible.

## V0.4 changes

- Compact roommate statement: date, type, note, and net amount affecting roommate balance. One month selector (or all months); current outstanding amount always covers all months. Tap a note to view exact time and full purchase/share amounts. Register settlements via a separate compact form.
- Export selected statement as copyable text, TXT, CSV or locally generated PNG. Long image statements are split into numbered PNG pages, and each page displays the same whole-selection subtotal and current all-month balance. No financial data is sent to a server.
- Compact single-column fund list: confirmed balance, deposit status, optional goal and direct deposit action. Tap the fund to see its withdrawal action, four-column history and expandable budget/history figures. Tap a history note for details or editing an eligible withdrawal. Fund settings remain accessible inside the detail view. Legacy unconfirmed planned contributions remain distinct from confirmed balances.
- Remove decorative copy and target-free filler labels. Essential accounting and safety notices remain.
- Existing confirmed deposits, withdrawals, dated notes, old records, budgets and settlement records are preserved. Old dates without recorded times have not been invented.

## New installation

Upload index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png to the root of a public GitHub repository. Settings → Pages → Deploy from a branch → main → / (root). Open the HTTPS URL and install from the browser.

## Data and future updates

Records stay in local IndexedDB. Different browsers/devices/origins may use independent storage. No encryption or sync; keep regular JSON backups. Retain the same URL and increment the service-worker cache version in each release.
