import { KINDS, type Home } from "../homes";

export const rooms = (h: Home) => (h.free ? `${h.free} ${h.free === 1 ? "room" : "rooms"} free` : "Full right now");
export const tel = (h: Home) => `tel:+1${h.phone.replace(/\D/g, "")}`;

/** The front of the patch: the home's own words. */
export function Front({ home }: { home: Home }) {
  return (
    <div data-side="front">
      <p className="kv-says">“{home.says}”</p>
      <p className="kv-free" data-full={!home.free}>{rooms(home)}</p>
    </div>
  );
}

/** The back: what is on the record. Nobody at the home can change it. */
export function Back({ home }: { home: Home }) {
  const facts = [["Licence", home.licence], ["Kind", KINDS[home.kind]], ["Beds allowed", home.beds], ["Last visit", home.visit], ["Problems found", home.findings]];
  return (
    <div data-side="back">
      <dl className="kv-record">
        {facts.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </div>
  );
}
