import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Nav from "./Nav";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Publications from "./sections/Publications";
import Contact from "./sections/Contact";
import { sections } from "../data/site";
import { filterFromPath, projectFromPath } from "../data/projects";
import { scrollToSection } from "../utils/scroll";
import "../styles/global.css";

/** Tracks which section is currently in the middle band of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    const onScroll = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return active;
}

function Main() {
  const active = useActiveSection();
  const spotlight = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Routes like /projects (or /projects/hockey-robot) jump to that section on first load.
  useEffect(() => {
    const path = window.location.pathname;
    const [id, sub] = path.split("/").filter(Boolean);
    if (id && sections.some((s) => s.id === id)) {
      requestAnimationFrame(() => {
        scrollToSection(id, "auto");
        // scrollToSection rewrites the URL to /projects; keep a valid project or filter link so Projects can show it.
        if (sub && (projectFromPath(path) || filterFromPath(path))) window.history.replaceState(null, "", path);
      });
    }
  }, []);

  useEffect(() => {
    const el = spotlight.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: PointerEvent) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      el.style.opacity = "1";
    };
    const leave = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="backdrop" aria-hidden>
        <div className="backdrop__grid" />
        <div className="backdrop__orb backdrop__orb--a" />
        <div className="backdrop__orb backdrop__orb--b" />
        <div className="backdrop__spotlight" ref={spotlight} />
      </div>
      <Nav active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default Main;
