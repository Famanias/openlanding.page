import { AsyncLocalStorage } from "node:async_hooks";

/**
 * Stands in for node:fs inside the Worker, which has no disk. The existing loaders read synchronously, so the
 * Worker first loads the files one request needs. `null` marks a file that is known not to exist.
 */
export type LoadedFiles = Map<string, string | null>;
const loaded = new AsyncLocalStorage<LoadedFiles>();

export function withFiles<T>(files: LoadedFiles, run: () => T): T {
  return loaded.run(files, run);
}

function lookup(file: unknown): string | null {
  const key = String(file).replace(/\\/g, "/").split("/public/").at(-1)!;
  const content = loaded.getStore()?.get(key);
  // Never answer "does not exist" by default: the loaders would quietly return a poorer result.
  if (content === undefined) throw new Error(`File was not loaded for this request: ${key}`);
  return content;
}

export const existsSync = (file: unknown): boolean => lookup(file) !== null;

export function readFileSync(file: unknown): string {
  const content = lookup(file);
  if (content === null) throw new Error(`ENOENT: ${String(file)}`);
  return content;
}

const noDisk = (): never => {
  throw new Error("The Worker has no disk.");
};
export { noDisk as createReadStream, noDisk as realpathSync, noDisk as statSync };
const fs = { existsSync, readFileSync, createReadStream: noDisk, realpathSync: noDisk, statSync: noDisk };
export default fs;
