import { FiArrowUpRight, FiFileText } from "react-icons/fi";
import { SiMedium } from "react-icons/si";
import { publications } from "../../data/publications";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { trackPointer } from "./Skills";

function Publications() {
  return (
    <section className="section" id="publications">
      <div className="container">
        <SectionHeading
          index="05"
          label="publications"
          title="Papers & writing"
          subtitle="Research reports and hands-on technical articles on robot learning, navigation, and control."
        />

        <div className="pubs-grid">
          {publications.map((pub, i) => {
            const isReport = pub.kind === "Technical Report";
            return (
              <Reveal key={pub.title} delay={0.08 * i} className={isReport ? "pubs-grid__featured" : undefined}>
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`pub-card card glow ${isReport ? "pub-card--report" : ""}`}
                  onMouseMove={trackPointer}
                >
                  <div className="pub-card__media">
                    {pub.image ? (
                      <img src={pub.image} alt="" loading="lazy" />
                    ) : (
                      <div className="pub-card__paper" aria-hidden>
                        <FiFileText />
                        <span className="mono">PDF</span>
                      </div>
                    )}
                  </div>
                  <div className="pub-card__body">
                    <div className="pub-card__meta">
                      <span className={`tag ${isReport ? "tag--accent" : ""}`}>{pub.kind}</span>
                      <span className="pub-card__venue">
                        {pub.venue === "Medium" && <SiMedium />} {pub.venue}
                      </span>
                    </div>
                    <h3 className="pub-card__title">{pub.title}</h3>
                    {pub.authors && <p className="pub-card__authors">{pub.authors}</p>}
                    <p className="pub-card__desc">{pub.description}</p>
                    {pub.highlights && (
                      <ul className="pub-card__highlights">
                        {pub.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    )}
                    <span className="pub-card__cta">
                      {isReport ? "Read the paper" : "Read on Medium"} <FiArrowUpRight />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Publications;
