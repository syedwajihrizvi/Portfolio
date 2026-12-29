import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import { SiHuggingface, SiMedium } from "react-icons/si";
import { site } from "../../data/site";
import { projects } from "../../data/projects";
import { publications } from "../../data/publications";
import { scrollToSection } from "../../utils/scroll";

const focusWords = ["robots", "AI for robots", "motion planners", "control systems", "full-stack software"];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const codeLines: { indent?: boolean; parts: [string, string][] }[] = [
  { parts: [["kw", "const "], ["var", "syed"], ["op", " = {"]] },
  { indent: true, parts: [["key", "role"], ["op", ": "], ["str", '"Robotics Engineer"'], ["op", ","]] },
  { indent: true, parts: [["key", "education"], ["op", ": "], ["str", '"MEng ECE (AI/ML) @ UWaterloo"'], ["op", ","]] },
  {
    indent: true,
    parts: [["key", "focus"], ["op", ": ["], ["str", '"robot learning"'], ["op", ", "], ["str", '"deep RL"'], ["op", "],"]],
  },
  {
    indent: true,
    parts: [["key", "previously"], ["op", ": ["], ["str", '"Ford"'], ["op", ", "], ["str", '"Solace"'], ["op", ", "], ["str", '"ADP"'], ["op", "],"]],
  },
  { indent: true, parts: [["key", "sideProject"], ["op", ": "], ["str", '"Hirvo"'], ["op", ","]] },
  { indent: true, parts: [["key", "stack"], ["op", ": ["], ["str", '"ROS 2"'], ["op", ", "], ["str", '"PyTorch"'], ["op", ", "], ["str", '"TS"'], ["op", "],"]] },
  { parts: [["op", "};"]] },
];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % focusWords.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="rotating">
      <AnimatePresence mode="wait">
        <motion.span
          key={focusWords[i]}
          className="rotating__word gradient-text"
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
          transition={{ duration: 0.4 }}
        >
          {focusWords[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Hero() {
  const stats = [
    { value: "4+", label: "years in industry" },
    { value: String(projects.length), label: "featured projects" },
    { value: String(publications.length), label: "papers & articles" },
  ];

  return (
    <section className="hero" id="top">
      <motion.div className="hero__content" variants={container} initial="hidden" animate="show">
        <motion.span variants={item} className="pill">
          <span className="pill__dot" />
          MEng ECE · AI & ML · University of Waterloo
        </motion.span>

        <motion.h1 variants={item} className="hero__title">
          Hi, I'm Syed.
          <br />
          <span className="hero__title-sub">
            I build <RotatingWord />
          </span>
        </motion.h1>

        <motion.p variants={item} className="hero__lede">
          Robotics engineer and UW ECE grad student exploring how deep learning, reinforcement learning, and diffusion
          models can help robots plan and act on their own. Backed by four years of production software at Ford, and
          building{" "}
          <a href="https://hirvo.ca" target="_blank" rel="noopener noreferrer" className="link">
            Hirvo
          </a>{" "}
          on the side.
        </motion.p>

        <motion.div variants={item} className="hero__actions">
          <button className="btn btn--primary" onClick={() => scrollToSection("projects")}>
            View projects <FiArrowRight />
          </button>
          <button className="btn btn--ghost" onClick={() => scrollToSection("contact")}>
            <FiMail /> Get in touch
          </button>
        </motion.div>

        <motion.div variants={item} className="hero__meta">
          <span className="hero__location">
            <FiMapPin /> Waterloo, ON
          </span>
          <span className="hero__divider" />
          <div className="socials">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={site.medium} target="_blank" rel="noopener noreferrer" aria-label="Medium">
              <SiMedium />
            </a>
            <a href={site.huggingface} target="_blank" rel="noopener noreferrer" aria-label="Hugging Face">
              <SiHuggingface />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__visual"
        initial={{ opacity: 0, y: 30, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="code-window">
          <div className="code-window__bar">
            <span className="code-window__dot" />
            <span className="code-window__dot" />
            <span className="code-window__dot" />
            <span className="code-window__name">about.ts</span>
          </div>
          <pre className="code-window__body">
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                className="code-line"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.07, duration: 0.35 }}
              >
                <span className="code-line__no">{i + 1}</span>
                <span className={line.indent ? "code-line__indent" : ""}>
                  {line.parts.map(([cls, text], j) => (
                    <span key={j} className={`tok-${cls}`}>
                      {text}
                    </span>
                  ))}
                </span>
              </motion.div>
            ))}
            <div className="code-line">
              <span className="code-line__no">{codeLines.length + 1}</span>
              <span className="caret" />
            </div>
          </pre>
        </div>

        <div className="hero__stats">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + i * 0.1 }}
            >
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.button
        className="hero__scroll"
        aria-label="Scroll to about"
        onClick={() => scrollToSection("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="hero__scroll-mouse">
          <span />
        </span>
      </motion.button>
    </section>
  );
}

export default Hero;
