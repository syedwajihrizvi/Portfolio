export interface Experience {
  company: string;
  position: string;
  location: string;
  period: string;
  description: string;
  skills: string[];
  highlights: string[];
}

export const experience: Experience[] = [
  {
    company: "Hirvo",
    position: "Founder & Full Stack Developer",
    location: "Waterloo, ON",
    period: "2025 — Present",
    description: `Building an AI-powered job search and recruitment platform that streamlines every step of hiring: resume
      parsing, video introductions, AI job matching, interview prep, and direct chat and video calls with recruiters.`,
    skills: ["React Native", "TypeScript", "Tailwind", "Spring Boot", "PostgreSQL", "AWS", "Docker", "AI Integration"],
    highlights: [
      "AI-powered interview preparation that generates questions, gives feedback, and analyzes profiles.",
      "Quick Apply feature that lets candidates apply to jobs in under 5 seconds.",
      "In-app video calling and chat so candidates can connect with recruiters directly.",
      "Resume upload with AI parsing into a structured profile.",
      "Applicant filtering across multiple metrics to make hiring easier for employers.",
      "AI-driven job matching based on each candidate's skills and experience.",
    ],
  },
  {
    company: "Ford Motor Company",
    position: "Lead Software Automation Engineer",
    location: "Kanata, ON",
    period: "2023 — 2025",
    description: `Lead automation engineer for several cloud components critical to Ford's next-generation vehicles, owning
      functional, integration, and hardware testing. My components ranked highest in testing scores and code coverage
      across Ford's FNV4 software team.`,
    skills: ["Python", "Automation", "Docker", "Jenkins", "Git", "Linux", "Integration Testing", "Hardware Testing", "TestRail", "Slash"],
    highlights: [
      "Maintained 100% rainy-day coverage across all testing requirements.",
      "Kept code coverage above 90% and branch coverage at 95% on all product code.",
      "Ensured every requirement had at least 3 rainy-day and 1 happy-path test case.",
      "Reduced code duplication to under 2% across all managed repositories using SonarQube.",
      "Developed hundreds of test cases in Python with the Slash testing framework.",
      "Configured Jenkins pipelines running functional, integration, and hardware test suites.",
      "Worked closely with developers to triage and fix priority bugs.",
    ],
  },
  {
    company: "Ford Motor Company",
    position: "Bluetooth Software Test Engineer",
    location: "Waterloo, ON",
    period: "2021 — 2023",
    description: `Automation engineer for the infotainment systems in many of Ford's vehicles, testing scenarios between connected
      user devices and the infotainment system through automated tests, log-analysis tooling, and in-vehicle testing.`,
    skills: ["Python", "Automation", "Selenium", "Appium", "Git", "Integration Testing", "Hardware Testing", "Slash"],
    highlights: [
      "Developed test cases covering multiple Bluetooth protocols with Python's Slash framework.",
      "Wrote unit tests that mocked API calls to keep coverage above 90%.",
      "Optimized Jenkins nodes to cut sanity-run time by nearly 28%.",
      "Built APIs and CLI tools for text analysis of log files.",
      "Used Appium to automate and analyze Android applications.",
    ],
  },
  {
    company: "Solace",
    position: "Software Automation Engineer (Co-op)",
    location: "Kanata, ON",
    period: "2020 — 2021",
    description: `Migrated APIs from XML to JSON, wrote functional tests for every endpoint in TCL, built REST endpoints in Java
      Spring Boot, and implemented protections to strip client-sensitive information from logs.`,
    skills: ["Java", "Spring Boot", "TCL", "SVN", "Linux", "Postman", "Vim"],
    highlights: [
      "Developed functional test cases in TCL to verify API endpoints.",
      "Migrated API functionality from XML to JSON.",
      "Verified endpoints with Postman and managed versions with SVN.",
    ],
  },
  {
    company: "ADP Canada",
    position: "Process Consultant",
    location: "Toronto, ON",
    period: "2019",
    description: `Documented and analyzed over 100 internal processes by time, cost, and efficiency, and worked with the RPA team
      to find automation opportunities worth nearly $500,000 in annual savings.`,
    skills: ["Excel", "Visio", "Python", "Blue Prism"],
    highlights: [
      "Wrote Standard Operating Procedures for 100+ processes.",
      "Used time, cost, and usage metrics to identify process bottlenecks.",
      "Worked with the RPA team on an algorithm to estimate automation savings.",
      "Presented automation progress to managers and directors in Scrum meetings.",
    ],
  },
];
