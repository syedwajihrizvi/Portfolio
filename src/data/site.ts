export const site = {
  name: "Syed Wajih Rizvi",
  role: "Robotics Engineer",
  resume: "/resume.pdf",
  github: "https://github.com/syedwajihrizvi",
  linkedin: "https://www.linkedin.com/in/syed-wajih-rizvi",
  medium: "https://medium.com/@syedwajihrizvi2000",
  huggingface: "https://huggingface.co/syedrizvi786",
};

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "publications", label: "Publications" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
