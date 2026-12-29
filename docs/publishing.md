# Publishing www.openlanding.page

A push to `master` on GitHub publishes the site to Cloudflare by itself. The steps are in
[`.github/workflows/publish.yml`](../.github/workflows/publish.yml) and [`scripts/cloudflare/publish.ts`](../scripts/cloudflare/publish.ts).

## Publish

1. Merge or push to `master`.
2. On GitHub, open **Actions > Publish**. A green run means the new version is live and was checked.

Pull requests, forks and other branches never publish. Forks never get the secrets. Other branches are kept from them only while the environment `cloudflare` allows just the branch `master`.

The new version first gets 0% of the visitors. The run checks it there, and only then gives it to everyone. After that it checks once more.

If two pushes come close together, the runs wait for each other. GitHub may cancel a waiting run when a newer one arrives. That is normal, because every run builds the newest `master`. For the same reason, re-running an old run publishes the newest `master`, not the old code.

## If a run fails

In almost every case visitors still get the version from before. Open the failed run and read the last lines of the red step. They say which version is active.

**If they say `THE BAD VERSION ... IS LIVE` or `MAY BE LIVE`, go back by hand at once** (see below). The run tried five times and could not. The log also gives the exact command.

| The message | What to do |
|---|---|
| `The environment cloudflare is not limited to the branch master` | On GitHub, open **Settings > Environments > cloudflare**. Under **Deployment branches and tags** choose **Selected branches and tags** and add only the branch `master`. |
| `The secret ... is missing` | Add it on GitHub under **Settings > Environments > cloudflare**, then choose **Re-run all jobs**. |
| `live pages are missing from this build` | Restore the pages. If you removed them on purpose, add a redirect for each in `next.config.ts`. |
| `Build addresses in ... exported files` | A page or share image points to localhost. Give that template's layout the right `metadataBase`. |
| `The following required secrets have not been set` | Set that secret on the Worker `openlanding-site` in Cloudflare. |
| `... in this build is blank` or `have noindex` | A page is empty, or hidden from search engines. Only `/404`, `/login`, and `/request-sent` may be hidden. Fix the page. Nothing was uploaded. |
| `Not published. The previous version is active.` | The new version failed its check and was taken back. The line above says which address failed. |
| `Not published. Visitors still get the previous version` | The same, but Cloudflare may still list the new version at 0%. That harms nobody, and the next publish replaces it. |
| `Visitors are split between versions` | Someone gave two versions a share. In Cloudflare, give one of them 100%, then re-run. |
| Anything about the network or a time-out | Choose **Re-run all jobs**. |

Do not cancel a run during the **Publish, check the live site, go back if it fails** step. If that happens before the check is done, visitors keep the previous version. After it, they have the checked new version, but without the last short check. Look at the site and re-run it. Canceling the separate **notify-indexnow** job is safe (it runs outside the `publish` concurrency lock).

## Go back by hand

1. On GitHub, choose **Actions > Publish > ... > Disable workflow**, so that no new run starts.
2. Under **Actions**, check that no Publish run is in progress or waiting. A run that is still going could undo your go-back. Wait for it, or cancel it if it has not reached **Publish, check the live site, go back if it fails** (or if it has already moved on to **notify-indexnow**).
3. In Cloudflare, open **Workers & Pages > openlanding-site > Deployments**.
4. Find the version that worked. Its tag is the start of the commit it was built from. Choose **Rollback** in its menu.
5. Undo the bad change on `master`.
6. Choose **Enable workflow** on GitHub, then push, or re-run the newest run.

Every publish uses the newest `master`. If the bad change is still in it, it comes back.

Going back changes only the site. Votes, sign-ins and the private bucket stay as they are.

## Open tabs

Each release lists its own files in `/release.json`. The next release also carries those files over, so tabs that are already open keep working. Only one earlier release is kept.

## Settings

The secrets are in the GitHub environment `cloudflare`, which only `master` can use:

| Secret | What it may do |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Workers **Editor**, only for the Worker `openlanding-site` |
| `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | **Object Read only**, only for the bucket `openlanding-downloads-private` |

The cache does not need clearing: Cloudflare keeps each version's files apart. Vote and download counts are the exception: they can be up to 2 hours old.
