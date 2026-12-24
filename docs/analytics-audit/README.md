# Tracker audit (F-244 analytics audit, 2026-12-24)

A browser check of Renta's first-party tracker on this site, with the Renta API replaced by a local recorder (never the real server).

```bash
node docs/analytics-audit/mock.js &                      # records POST /events on 127.0.0.1:4010
NEXT_PUBLIC_RENTA_TRACK_LOCAL=1 \
NEXT_PUBLIC_RENTA_STORE_URL=http://127.0.0.1:4010/api/store/v1 NEXT_PUBLIC_RENTA_STORE_KEY=pk_test_local \
RENTA_STORE_URL=http://127.0.0.1:4010/api/store/v1 npx next dev -p 3123
node docs/analytics-audit/run.js                         # first load, client-side navigation, scroll, phone tap, leaving
node docs/analytics-audit/local.js                       # run the server WITHOUT NEXT_PUBLIC_RENTA_TRACK_LOCAL: expect 0 events
```

`run.js` and `local.js` use Playwright (`NODE_PATH` to a global install). What it showed and what was fixed is in the backend report, F-244 "Analytics audit".

- Nothing is counted on localhost, 127.x, 0.0.0.0, [::1] and *.local unless `NEXT_PUBLIC_RENTA_TRACK_LOCAL=1`.
- The tracker does not honour Do Not Track and shows no consent banner: it keeps a random visitor id in the browser and nothing else.
