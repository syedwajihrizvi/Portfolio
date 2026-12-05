import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { sections, site } from "../data/site";
import { scrollToSection } from "../utils/scroll";

interface Props {
  active: string;
}

function Nav({ active }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__inner">
        <a
          href="/"
          className="nav__logo"
          onClick={(e) => {
            e.preventDefault();
            go("top");
          }}
        >
          <span className="nav__logo-mark">SWR</span>
          <span className="nav__logo-text">
            syed<span className="accent">.</span>wajih<span className="accent">.</span>rizvi
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`/${s.id}`}
              className={`nav__link ${active === s.id ? "is-active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                go(s.id);
              }}
            >
              {active === s.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="nav__pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="nav__link-text">{s.label}</span>
            </a>
          ))}
        </nav>

        <a className="btn btn--ghost btn--sm nav__resume" href={site.resume} target="_blank" rel="noopener noreferrer">
          <FiDownload /> Resume
        </a>

        <button className="nav__toggle" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {sections.map((s, i) => (
              <motion.a
                key={s.id}
                href={`/${s.id}`}
                className={`nav__mobile-link ${active === s.id ? "is-active" : ""}`}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
                onClick={(e) => {
                  e.preventDefault();
                  go(s.id);
                }}
              >
                <span className="mono muted">0{i + 1}</span> {s.label}
              </motion.a>
            ))}
            <a className="btn btn--primary" href={site.resume} target="_blank" rel="noopener noreferrer">
              <FiDownload /> Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Nav;
