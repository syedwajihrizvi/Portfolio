import waterlooLogo from "../../assets/images/about/uni.png";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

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

const focusAreas = [
  { title: "Robot learning", text: "Diffusion policies and imitation learning for manipulation." },
  { title: "Planning & control", text: "IK, motion planning, PD / CLF / CBF controllers, localization." },
  { title: "Production software", text: "Test automation, CI pipelines, and full-stack products." },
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
                at Ford Motor Company, most recently as a Lead Software Automation Engineer, building test frameworks and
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
                <img src={waterlooLogo} alt="" className="edu-card__logo" />
                <div>
                  <span className="edu-card__period mono">{e.period}</span>
                  <h4 className="edu-card__degree">{e.degree}</h4>
                  <p className="edu-card__detail">{e.detail}</p>
                  <p className="edu-card__school">{e.school}</p>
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
