# ReviewHub — Board Exam Review Center

## This package targets your existing Worker

Your current website URL is `https://review-center.isu-bsais.workers.dev/`. The Worker name in `wrangler.toml` is therefore set to **`review-center`** so a deployment from this project updates that Worker instead of creating a differently named Worker with a different URL.

1. Extract this ZIP.
2. Open the folder containing `wrangler.toml`.
3. Confirm you are logged into the Cloudflare account that owns `review-center`.
4. Deploy from that exact folder:

```bash
npx wrangler whoami
npx wrangler deploy
```

Review the deployment output. It should identify the Worker as `review-center`. Then open `https://review-center.isu-bsais.workers.dev/` and refresh. The root route serves `public/index.html`; `/api/health` returns JSON.

If Wrangler reports that the Worker does not exist, you may be logged into a different Cloudflare account. Do not create a new Worker under a different name if you want to keep the existing URL.

## Local preview

```bash
npx wrangler dev
```
