# Moonful 月月有余 · V0.3

Offline-first reverse budgeting. No backend, analytics or external dependencies.

## Update from V0.2 (keep your data)

1. On the currently installed Moonful, open 设置 → 数据与隐私 → 完整备份（JSON） → 导出. Save the backup privately. Never upload it to GitHub.
2. Use the **existing** cyc830/moonful repository and main branch. Upload the new index.html and sw.js together, replacing the files of the same name at the repository root. The icons and manifest are unchanged; README.md can also be replaced.
3. Wait for GitHub Pages deployment to finish. Open Moonful at the same URL, https://cyc830.github.io/moonful/ using the same browser/app. When the update prompt appears, tap it. If no prompt appears, close other Moonful tabs/app windows and reopen online; allow time for the service worker to check. Do not clear site data, reset the ledger or reinstall just to update.
4. In 设置, verify V0.3. Check existing transactions, funds and roommate net balances. Test a sample record and export a fresh backup. If the app unexpectedly appears empty, do not initialize a new ledger; verify the URL and use your private backup if needed.

Database name (moonful-ledger), store (ledger), state key and data schema version (1) are unchanged. V0.2 JSON backups remain compatible; new fund confirmation logs and transaction/settlement times are optional additive fields. Old records do not acquire invented times. Updating the cached app assets is not a database reset.

## What's new

- Roommate statement: shared expenses and settlement transfers, time (if available), notes, category, total and both shares, direction and net change. Search and filter by month/type. Old transfers/expenses remain in the list, since the net settlement does not mark each item individually.
- All funds: confirmed actual net amount, planned balance, contribution progress, and pending confirmations. Confirm deposits against the relevant current or past budget month; may be partial. Confirm only money actually deposited. Withdrawals from either type of fund decrease confirmed net savings and are recorded with date, time and note. Existing withdrawals remain unchanged. Legacy past contributions were budget allocations, not necessarily real deposits. Review before confirming. If old withdrawals exceed recorded actual deposits, a negative confirmed net amount is displayed until reconciled.
- Fund detail, bill history, JSON and CSV include deposit confirmation records. Legacy aggregate confirmations appear with month only. Opening balances are taken as the existing entered amount. Actual verified new fund conversions remain counted as savings; unverified legacy conversions stay as separate bookkeeping records.
- Fund withdrawals remain within an open budget month; archived expenses and withdrawals are read-only. Historical deposit confirmations can be added from the fund page. No cloud synchronization.

## New installation

Upload index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png to the root of a public GitHub repository. Settings → Pages → Deploy from a branch → main → / (root). Open HTTPS URL, wait for app cache, install from browser.

## Data and future updates

Records are stored locally in IndexedDB. Different browsers, devices and origins may have separate ledgers. Browser storage can be erased; keep regular JSON backups. No encryption or synchronization. Keep same URL and increment service-worker cache version each release. Export a backup before updates.
