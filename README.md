# ReviewHub — Board Exam Review Center

## Important: deploy the correct project folder

1. Extract this ZIP.
2. Open the extracted `reviewhub-deploy-ready` folder — the same folder that contains `wrangler.toml`.
3. Run the commands below from that folder, not from its parent and not from an older project folder.

```bash
npx wrangler whoami
npx wrangler deploy
```

After deployment, open the exact `*.workers.dev` URL printed by the deploy command. The `/` route serves `public/index.html`; `/api/health` returns JSON.

If the browser still shows “Hello World”, it is almost certainly opening a different/older Worker URL or the deploy command was run from another directory. Confirm the deployed Worker name is `reviewhub-board-exam-center`.

## Local preview

```bash
npx wrangler dev
```

Open the local URL printed by Wrangler.
