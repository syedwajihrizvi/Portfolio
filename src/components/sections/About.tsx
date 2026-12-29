import { FiArrowRight, FiCheckCircle, FiFileText } from "react-icons/fi";
import pytorchCertificate from "../../assets/images/certificates/pytorch-bootcamp.webp";
import waterlooLogo from "../../assets/images/about/uni.webp";
import { renderIcon } from "../../utils/icons";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { showProjects } from "../../utils/scroll";

const education = [
  {
    degree: "Master of Engineering, Electrical & Computer Engineering",
    detail: "Specialization in Artificial Intelligence & Machine Learning",
    school: "University of Waterloo",
    period: "2026 – 2028",
  },
  {
    degree: "Mechanical Engineering and Computer Science",
    detail: "Undergraduate degree",
    school: "University of Waterloo",
    period: "Class of 2023",
  },
];

const courses = [
  { code: "ECE 780", name: "Robot Learning" },
  { code: "ECE 657", name: "Introduction to Machine Learning" },
  { code: "ECE 657D", name: "Deep Learning" },
  { code: "ME 744", name: "Computational Intelligence" },
  { code: "ECE 481", name: "Digital Control Systems" },
  { code: "ECE 659", name: "Intelligent Sensors and Wireless Networks" },
];

const focusAreas: { title: string; text: string; link?: { label: string; filter: string } }[] = [
  { title: "Robot learning", text: "Diffusion policies and imitation learning for manipulation." },
  {
    title: "Applied deep learning",
    text: "Eight PyTorch models live on Hugging Face: detection, segmentation, classification, and generative play design.",
    link: { label: "See the models", filter: "Machine Learning" },
  },
  { title: "Planning & control", text: "IK, motion planning, PD / CLF / CBF controllers, localization." },
  { title: "Production software", text: "Test automation, CI pipelines, and full-stack products." },
];

const certifications = [
  {
    name: "PyTorch for Deep Learning Bootcamp",
    detail: "52 hours, taught by Daniel Bourke and Andrei Neagoie",
    issuer: "Udemy",
    date: "December 2026",
    icon: "pytorch",
    image: pytorchCertificate,
    pdf: "/pytorch_certificate.pdf",
    verify: "https://ude.my/UC-183aa883-2a1d-46a8-a20c-272ef66fe88c",
  },
];

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading index="01" label="about" title="A little about me" />

        <div className="about">
          <div className="about__bio">
            <Reveal>
              <p>
                I'm a robotics engineer currently doing my Master of Engineering in Electrical & Computer Engineering at
                the University of Waterloo, specializing in AI and machine learning. What excites me most is where
                learning meets the physical world: how deep learning, reinforcement learning, and generative models like
                diffusion policies can let robots plan, adapt, and act in messy, real environments.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p>
                Most recently I trained a diffusion policy that decides which of two Franka Panda arms should take each
                pick-and-place task, 2.4× faster than planning with MoveIt. Alongside that, I've built a 6-DOF arm from
                scratch, mobile robots that localize and navigate on their own, and controllers ranging from cascaded
                digital control loops to control barrier functions.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p>
                I came to robotics with a strong software foundation. I started programming in 2018 and spent four years
                at Ford Motor Company, most recently as a Software Engineer, building test frameworks and
                CI pipelines for next-generation vehicle software. I bring the same habits to robotics: code that is
                tested, maintainable, and ready to run on real hardware.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p>
                In my spare time I build{" "}
                <a href="https://hirvo.ca" target="_blank" rel="noopener noreferrer" className="link">
                  Hirvo
                </a>
                , an AI-powered job search platform with interview prep, quick apply, and built-in video calling and
                chat.
              </p>
            </Reveal>

            <div className="focus-grid">
              {focusAreas.map((f, i) => (
                <Reveal key={f.title} delay={0.1 * i} className="focus-card">
                  <span className="focus-card__index mono">0{i + 1}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  {f.link && (
                    <button className="text-btn" onClick={() => showProjects(f.link!.filter)}>
                      {f.link.label} <FiArrowRight />
                    </button>
                  )}
                </Reveal>
              ))}
            </div>
          </div>

          <div className="about__edu">
            <Reveal>
              <h3 className="subheading">Education</h3>
            </Reveal>
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={0.1 * i} className="edu-card card">
                <img src={waterlooLogo} alt="" loading="lazy" className="edu-card__logo" />
                <div>
                  <span className="edu-card__period mono">{e.period}</span>
                  <h4 className="edu-card__degree">{e.degree}</h4>
                  <p className="edu-card__detail">{e.detail}</p>
                  <p className="edu-card__school">{e.school}</p>
                </div>
              </Reveal>
            ))}

            <Reveal>
              <h3 className="subheading about__cert-heading">Certification</h3>
            </Reveal>
            {certifications.map((c) => (
              <Reveal key={c.name} className="edu-card edu-card--cert card">
                <a href={c.pdf} target="_blank" rel="noopener noreferrer" className="edu-card__cert">
                  <img src={c.image} alt={`${c.issuer} certificate of completion: ${c.name}`} loading="lazy" />
                </a>
                <span className="edu-card__logo edu-card__logo--icon">{renderIcon(c.icon, "1.6rem")}</span>
                <div>
                  <span className="edu-card__period mono">{c.date}</span>
                  <h4 className="edu-card__degree">{c.name}</h4>
                  <p className="edu-card__detail">{c.detail}</p>
                  <p className="edu-card__school">{c.issuer}</p>
                  <div className="edu-card__links">
                    <a className="btn btn--ghost btn--sm" href={c.pdf} target="_blank" rel="noopener noreferrer">
                      <FiFileText /> View
                    </a>
                    <a className="btn btn--ghost btn--sm" href={c.verify} target="_blank" rel="noopener noreferrer">
                      <FiCheckCircle /> Verify
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.15} className="courses">
              <h3 className="subheading">Relevant coursework</h3>
              <ul className="course-list">
                {courses.map((c) => (
                  <li key={c.code} className="course-pill">
                    <span className="course-pill__code mono">{c.code}</span>
                    {c.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
