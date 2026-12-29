export interface SkillGroup {
  title: string;
  icon: string;
  blurb: string;
  skills: { name: string; icon?: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Robotics & Controls",
    icon: "ros",
    blurb: "Manipulation, motion planning, localization, and classical control.",
    skills: [
      { name: "ROS 2", icon: "ros" },
      { name: "MoveIt 2" },
      { name: "Gazebo / RViz", icon: "gazebo" },
      { name: "Inverse Kinematics" },
      { name: "Motion Planning" },
      { name: "CLF / CBF Control", icon: "controls" },
      { name: "MATLAB", icon: "matlab" },
      { name: "Simulink", icon: "simulink" },
      { name: "Raspberry Pi", icon: "raspberrypi" },
      { name: "Arduino", icon: "arduino" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "pytorch",
    blurb: "Robot learning with generative models and imitation from demonstrations.",
    skills: [
      { name: "PyTorch", icon: "pytorch" },
      { name: "Diffusion Policies" },
      { name: "Imitation Learning" },
      { name: "LeRobot" },
      { name: "NumPy", icon: "numpy" },
      { name: "Hugging Face", icon: "huggingface" },
      { name: "Gradio" },
      { name: "CNNs" },
      { name: "Transformers" },
      { name: "RGB-D Perception" },
    ],
  },
  {
    title: "Languages",
    icon: "python",
    blurb: "What I reach for day to day.",
    skills: [
      { name: "Python", icon: "python" },
      { name: "C++", icon: "cplusplus" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Java", icon: "java" },
      { name: "SQL", icon: "sql" },
      { name: "HTML / CSS", icon: "html" },
    ],
  },
  {
    title: "Software Engineering",
    icon: "docker",
    blurb: "Production systems, CI pipelines, and high-coverage test automation.",
    skills: [
      { name: "React", icon: "react" },
      { name: "React Native", icon: "react" },
      { name: "Spring Boot", icon: "springboot" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Git", icon: "git" },
      { name: "Docker", icon: "docker" },
      { name: "AWS", icon: "aws" },
      { name: "Jenkins", icon: "jenkins" },
      { name: "Linux", icon: "linux" },
      { name: "Selenium", icon: "selenium" },
    ],
  },
];
