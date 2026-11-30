import type { MouseEvent } from "react";
import { skillGroups } from "../../data/skills";
import { renderIcon } from "../../utils/icons";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

/** Feeds the cursor position to CSS so the card border can glow where the pointer is. */
export const trackPointer = (e: MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          index="02"
          label="skills"
          title="Tools of the trade"
          subtitle="From ROS 2 nodes on a Raspberry Pi to diffusion policies on a GPU, backed by years of production software."
        />

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.title}
              delay={0.06 * i}
              className="skill-card card glow"
              onMouseMove={trackPointer}
            >
              <div className="skill-card__head">
                <span className="icon-badge">{renderIcon(group.icon, "1.25rem")}</span>
                <div>
                  <h3 className="skill-card__title">{group.title}</h3>
                  <p className="skill-card__blurb">{group.blurb}</p>
                </div>
              </div>
              <ul className="chip-list">
                {group.skills.map((s) => (
                  <li key={s.name} className="chip">
                    {s.icon && <span className="chip__icon">{renderIcon(s.icon, "0.95rem")}</span>}
                    {s.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
