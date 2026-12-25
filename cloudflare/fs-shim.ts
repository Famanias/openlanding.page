/**
 * Stands in for node:fs inside the Worker, which has no disk. Everything that needs a repo file is built ahead of time.
 * It throws instead of answering "does not exist", because the loaders would then quietly return a poorer result.
 */
const noDisk = (file?: unknown): never => {
  throw new Error(`The Worker has no disk: ${String(file)}`);
};
export { noDisk as createReadStream, noDisk as existsSync, noDisk as readFileSync, noDisk as realpathSync, noDisk as statSync };
const fs = { existsSync: noDisk, readFileSync: noDisk, createReadStream: noDisk, realpathSync: noDisk, statSync: noDisk };
export default fs;
