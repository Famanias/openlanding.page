import { Header } from "./ui/Header";
import { Stage } from "./stage/Stage";
import { STILL } from "./still";

export default function KivverPage() {
  return (
    <>
      {/* Here and not in the layout, because the HTML download only takes the page. */}
      <style>{`@media (prefers-reduced-motion:reduce){${STILL}}`}</style>
      <a href="#find" className="kv-skip">Skip to the homes</a>
      <Header />
      <main>
        <Stage />
      </main>
      <footer className="kv-footer">
        <p><b>kivver</b> <i>noun</i> mountain talk for a cover, or a quilt.</p>
        <p>Kivver is made up, and so are its homes, records and phone numbers. It has no tie to the Commonwealth of Kentucky.</p>
      </footer>
    </>
  );
}
