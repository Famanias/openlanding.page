# Publishing www.openlanding.page

A push to `master` on GitHub publishes the site to Cloudflare by itself. The steps are in
[`.github/workflows/publish.yml`](../.github/workflows/publish.yml) and [`scripts/cloudflare/publish.ts`](../scripts/cloudflare/publish.ts).

## Publish

1. Merge or push to `master`.
2. On GitHub, open **Actions > Publish**. A green run means the new version is live and was checked.

Pull requests, forks and other branches never publish and never get the secrets.

If two pushes come close together, the runs wait for each other. GitHub may cancel a waiting run when a newer one arrives. That is normal, because every run builds the newest `master`. For the same reason, re-running an old run publishes the newest `master`, not the old code.

## If a run fails

The live site stays as it was. Open the failed run and read the red step.

| The message | What to do |
|---|---|
| `The secret ... is missing` | Add it on GitHub under **Settings > Environments > cloudflare**, then choose **Re-run all jobs**. |
| `live pages are missing from this build` | Restore the pages. If you removed them on purpose, add a redirect for each in `next.config.ts`. |
| `Build addresses in ... exported files` | A page or share image points to localhost. Give that template's layout the right `metadataBase`. |
| `The following required secrets have not been set` | Set that secret on the Worker `openlanding-site` in Cloudflare. |
| `Not published. The previous version is active again.` | The new version went live, failed the live check and was taken back. The line above it names the address that failed. |
| Anything about the network or a time-out | Choose **Re-run all jobs**. |

Do not cancel a run during its last step. If that happens, check the site and re-run it.

## Go back by hand

1. In Cloudflare, open **Workers & Pages > openlanding-site > Deployments**.
2. Find the version that worked. Its tag is the start of the commit it was built from. Choose **Rollback** in its menu.
3. Undo the bad change on `master`.

The next push, or a re-run, publishes the newest `master` again and so ends the go-back. If the bad change is still in `master`, it comes back too. To keep the old version for longer, first choose **Actions > Publish > ... > Disable workflow** on GitHub.

Going back changes only the site. Votes, sign-ins and the private bucket stay as they are.

## Open tabs

Each release lists its own files in `/release.json`. The next release also carries those files over, so tabs that are already open keep working. Only one earlier release is kept.

## Settings

The secrets are in the GitHub environment `cloudflare`, which only `master` can use:

| Secret | What it may do |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Workers **Editor**, only for the Worker `openlanding-site` |
| `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | **Object Read only**, only for the bucket `openlanding-downloads-private` |

The cache does not need clearing: Cloudflare keeps each version's files apart.
