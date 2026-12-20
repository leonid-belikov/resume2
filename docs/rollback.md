# Production rollback

Use this when a release breaks the production Worker `resume2-production`. Roll back first, then fix forward.

Wrangler commands run from the repository root and need access to the Cloudflare account (`npx wrangler login`). Every step can also be done in the Cloudflare dashboard.

## 1. Find the version to return to

```sh
npx wrangler versions list --env production
```

The command shows the 10 most recent versions. The log of each `deploy-production` job also shows the version ID of that release. Note the ID of the current version too: it is needed to roll forward without a new release.

## 2. Roll back

```sh
npx wrangler rollback <version-id> --env production
```

In the dashboard: Workers & Pages → `resume2-production` → Deployments → menu of the version → Rollback.

All traffic moves to the selected version. No build runs.

## 3. Check

```sh
npx wrangler deployments status --env production
```

The active version must be the selected one. Open https://resume2-production.leonidbelikov.workers.dev and check the pages that were broken.

## 4. Fix forward

Merge the fix into `main`, then push a new `v*` tag on that commit. Do not move or reuse an existing tag.

If the rollback turns out to be unnecessary, run the command from step 2 with the ID of the newer version.

## Limits

- Only the 100 most recent versions are available for rollback.
- Resources connected to the Worker (for example storage) are not rolled back. The site has none now.
