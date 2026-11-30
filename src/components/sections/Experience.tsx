import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiChevronDown, FiMapPin } from "react-icons/fi";
import { experience, type Experience as ExperienceType } from "../../data/experience";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

function TimelineItem({ job, index }: { job: ExperienceType; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={0.05 * index} className="timeline__item">
      <span className="timeline__dot" aria-hidden />
      <div className="timeline__card card">
        <div className="timeline__head">
          <div>
            <h3 className="timeline__role">{job.position}</h3>
            <p className="timeline__company">
              <span className="accent">{job.company}</span>
              <span className="muted">
                <FiMapPin /> {job.location}
              </span>
            </p>
          </div>
          <span className="timeline__period mono">{job.period}</span>
        </div>

        <p className="timeline__desc">{job.description}</p>

        <ul className="chip-list chip-list--sm">
          {job.skills.map((s) => (
            <li key={s} className="chip chip--sm">
              {s}
            </li>
          ))}
        </ul>

        <button className="text-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Hide highlights" : "Show highlights"}
          <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-btn__icon">
            <FiChevronDown />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              className="highlights"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {job.highlights.map((h) => (
                <li key={h}>
                  <FiCheck className="accent" />
                  <span>{h}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

function Experience() {
  return (
    <section className="section" id="work">
      <div className="container container--narrow">
        <SectionHeading
          index="03"
          label="experience"
          title="Where I've worked"
          subtitle="From automotive software, enterprise messaging, process consulting, and my own startup."
        />
        <div className="timeline">
          {experience.map((job, i) => (
            <TimelineItem key={job.company + job.position} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
