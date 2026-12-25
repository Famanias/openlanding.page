import CaleratileworksApp from "./CaleratileworksApp";
import { discoverUploadedMedia } from "./lib/mediaRegistry";

// The images folder ships with the repo, so it is read once at build time.
export default function CaleratileworksPage() {
  return <CaleratileworksApp mediaMap={discoverUploadedMedia()} />;
}
