# ReviewHub — Board Exam Review Center

This project is configured so Cloudflare Workers Static Assets serves the homepage and other public files directly. The Worker runs first only for `/api/*` requests.

## Required project layout

```text
review-center/
├── wrangler.toml
├── src/
│   └── worker.js
└── public/
    └── index.html
```

## Deploy to the existing Worker

1. Extract this ZIP.
2. In Termux, `cd` into the extracted `review-center-static-fix` directory — the same directory that contains `wrangler.toml`.
3. Confirm the files are present:

   ```bash
   ls -la
   ls -la public
   ```

4. Deploy this exact configuration:

   ```bash
   npx wrangler deploy --config ./wrangler.toml
   ```

5. Confirm Wrangler reports that it deployed Worker `review-center` and the `workers.dev` URL.
6. Open `https://review-center.isu-bsais.workers.dev/` in a private/incognito tab.

## Verify

- Homepage: `https://review-center.isu-bsais.workers.dev/`
- Health endpoint: `https://review-center.isu-bsais.workers.dev/api/health`

The homepage should display **ReviewHub | Board Exam Review Center**. The health endpoint should return JSON with `"ok": true`.

If Wrangler reports a different Worker name or a different deployed URL, stop and check the directory/configuration before assuming this URL was updated. This ZIP cannot deploy to your Cloudflare account by itself; you must run the deployment command while authenticated with Wrangler.
