import { FiArrowUp, FiGithub, FiLinkedin } from "react-icons/fi";
import { SiHuggingface, SiMedium } from "react-icons/si";
import { site } from "../data/site";
import { scrollToSection } from "../utils/scroll";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="muted">
          © {new Date().getFullYear()} {site.name}. Built with React, TypeScript & Framer Motion.
        </p>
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
          <button onClick={() => scrollToSection("top")} aria-label="Back to top" className="footer__top">
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
