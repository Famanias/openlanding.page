import type { DownloadsBucket } from "../src/lib/downloads/storage";

/** The binding itself could also write and delete. The rest of the Worker only ever sees these two reads. */
export function readOnlyBucket(bucket: DownloadsBucket): DownloadsBucket {
  return { head: key => bucket.head(key), get: key => bucket.get(key) };
}
