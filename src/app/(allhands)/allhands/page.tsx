import { Chart } from "./chart/Chart";
import { Contact } from "./contact/Contact";
import { Header } from "./Header";
import { Lineup } from "./lineup/Lineup";
import { SmoothScroll } from "./motion/SmoothScroll";
import { PROFILE } from "./profile";
import { Record } from "./record/Record";
import { TEAM } from "./team";
import { Work } from "./work/Work";

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.title,
  email: `mailto:${PROFILE.email}`,
  knowsAbout: TEAM.flatMap((d) => [d.name, ...d.tools]),
};

export default function AllHandsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
      <SmoothScroll />
      <a href="#work" className="ah-skip">
        Skip to work
      </a>
      <Header />
      <main>
        <Lineup />
        <Work />
        <Chart />
        <Record />
      </main>
      <Contact />
    </>
  );
}
