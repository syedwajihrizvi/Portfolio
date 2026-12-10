import airbnb from "../assets/images/projects/airbnb/airbnb.webp";
import iPhone15 from "../assets/images/projects/apple/iPhone15.png";
import iPhone16 from "../assets/images/projects/apple/iPhone16.webp";
import hirvo from "../assets/images/projects/hirvo/hirvo.png";
import paintVideoOne from "../assets/videos/paint1.mp4";
import paintVideoTwo from "../assets/videos/paint2.mp4";
import paintVideoThree from "../assets/videos/paint3.mp4";
import ballandbeamVideo from "../assets/videos/balance_beam.mp4";
import ece687Video from "../assets/videos/ece_687_video_1.5x.mp4";
import pathtraversalvideo from "../assets/videos/path-traversal-turtlebot.mp4";
import pandaVideo from "../assets/videos/panda_pick_place.mp4";
import armVideo from "../assets/videos/arm_test.mp4";
import dualPandaVideo from "../assets/videos/dual_panda_diffusion.mp4";
import strawberryCart from "../assets/images/projects/strawberry/cart.jpg";

export interface Usage {
  title: string;
  description: string;
  icon: string;
}

export type ProjectCategory = "Robotics & AI" | "Software";

export type ProjectMedia =
  | { type: "video"; sources: string[]; playbackRate?: number }
  | { type: "image"; src: string };

export interface Metric {
  value: string;
  label: string;
  /** Placeholder number awaiting the real result. Outlined in dev so it's easy to spot; looks normal in production. */
  sample?: boolean;
}

export interface Project {
  /** URL name: the project opens at /projects/<slug>. Keep it stable once shared. */
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  usage: Usage[];
  /** Headline results, shown as stats on the card and in the modal. */
  metrics?: Metric[];
  media: ProjectMedia;
  github?: string;
  live?: string;
  paper?: string;
  status?: string;
}

export interface MinorProject {
  title: string;
  description: string;
  tools: string[];
  github?: string;
}

export const projects: Project[] = [
  {
    slug: "dual-panda-diffusion",
    title: "Diffusion-Based Arm Selection for Dual Panda Arms",
    summary:
      "A guided diffusion policy decides which of two robot arms should take each pick-and-place task, 2.4× faster than MoveIt.",
    description: `When two robot arms share a workspace, every task raises a question: which arm should do it, or can neither?
      Planning a motion for every arm with MoveIt is reliable but slow. We trained a single diffusion policy on MoveIt
      demonstrations that generates 16 candidate trajectories per arm from an overhead RGB image and depth map, then
      executes the cheapest collision-free one. Sampling is guided with differentiable forward kinematics to avoid
      obstacles and hit grasp and place targets, and declined tasks fall back to MoveIt. On 600 unseen pick-and-place
      tasks with two Franka Emika Panda arms in Gazebo, guided diffusion decides in 0.16 s versus 0.38 s for MoveIt with
      cheaper motions, guidance raises success from 86.6% to 93.8%, and the hybrid reaches 96.2%, statistically on par
      with MoveIt's 97.8%. ECE 780 Robot Learning project, University of Waterloo.`,
    category: "Robotics & AI",
    usage: [
      {
        title: "Diffusion Policy / PyTorch",
        description:
          "Trained a LeRobot diffusion policy (DDIM, 1-D U-Net) shared across both arms, plus small MLP ensembles for arm and sample selection.",
        icon: "pytorch",
      },
      {
        title: "ROS 2 / MoveIt 2",
        description:
          "Generated tens of thousands of RRT-Connect demonstrations, served as the baseline and fallback planner, and ran exact collision checks.",
        icon: "ros",
      },
      {
        title: "Gazebo",
        description:
          "Simulated two Franka Panda arms on a shared, cluttered table and executed every evaluated trajectory across 600 held-out test tasks.",
        icon: "gazebo",
      },
    ],
    metrics: [
      { value: "2.4×", label: "faster decisions than MoveIt" },
      { value: "96.2%", label: "success with MoveIt fallback" },
      { value: "600", label: "unseen test tasks" },
    ],
    media: { type: "video", sources: [dualPandaVideo] },
    paper: "/dual_panda_diffusion_report.pdf",
  },
  {
    slug: "vla-arm",
    title: "VLA Manipulator Arm",
    summary:
      "A 6-DOF arm built from scratch with servo motors, an STM32 controller, and custom inverse kinematics, heading toward learned control.",
    description: `A 6-DOF robotic arm built from scratch with servo motors, an STM32 microcontroller for low-level servo
      control, and custom inverse kinematics. Next up: mounting it on a
      mecanum-wheeled base for mobile manipulation, then exploring learning-based control, with reinforcement learning,
      imitation learning, and VLA models all on the table.`,
    category: "Robotics & AI",
    usage: [
      { title: "ROS 2", description: "Middleware connecting kinematics, motor control, and sensor nodes.", icon: "ros" },
      {
        title: "Raspberry Pi",
        description: "Onboard compute for servo control, sensor data, and running models.",
        icon: "raspberrypi",
      },
      {
        title: "STM32",
        description: "Microcontroller handling real-time, low-level servo control beneath the ROS 2 stack.",
        icon: "stm32",
      },
      { title: "Python", description: "Inverse kinematics, control logic, and learning algorithms.", icon: "python" },
    ],
    metrics: [{ value: "6", label: "degrees of freedom, built from scratch" }],
    media: { type: "video", sources: [armVideo] },
    status: "In progress",
  },
  {
    slug: "panda-pick-and-place",
    title: "Franka Emika Panda Pick and Place",
    summary: "Autonomous pick-and-place on a 7-DOF Panda arm with inverse kinematics and joint-space PD control.",
    description: `Autonomous pick-and-place manipulation using a 7-DOF Franka Emika Panda robotic arm in simulation. Inverse
      kinematics computes joint configurations that place the end effector at desired Cartesian positions and
      orientations, while a joint-space PD controller drives the manipulator toward each target. The system executes a
      complete sequence: approach, grasp, lift, transport, placement, gripper actuation, and retreat. Custom grasp poses
      account for object geometry, reachability, and collision constraints.`,
    category: "Robotics & AI",
    usage: [
      {
        title: "ROS 2",
        description:
          "ROS 2 nodes and control logic for commanding the Panda arm, executing manipulation sequences, and controlling the gripper.",
        icon: "ros",
      },
      {
        title: "Gazebo / RViz",
        description: "Simulated the 7-DOF Panda and visualized joint motion, end-effector poses, and trajectories.",
        icon: "gazebo",
      },
      {
        title: "Python",
        description: "Inverse kinematics, joint-space PD control, Cartesian target generation, and grasp sequencing.",
        icon: "python",
      },
    ],
    metrics: [
      { value: "10/10", label: "successful pick-and-place cycles", sample: true },
      { value: "<1 cm", label: "placement error", sample: true },
      { value: "7", label: "joints controlled" },
    ],
    media: { type: "video", sources: [pandaVideo], playbackRate: 4 },
    github: "https://github.com/syedwajihrizvi/6_dof",
  },
  {
    slug: "strawberry-runner-detection",
    title: "Strawberry Runner Detection for a Robotic Cutter",
    summary:
      "Field-collected farm images and 12 benchmarked neural networks to spot strawberry runners, the first step toward a robot that cuts them.",
    description: `Growers cut strawberry runners by hand because they drain resources from the fruit, and a robotic cutter first
      has to tell a runner from a look-alike leaf stalk. Our team of four built three versions of a sensor cart that
      straddles a strawberry row and recorded at a working farm, keeping 6,549 RealSense D405 frames across a sunny and an
      overcast day. My main focus was this field data collection. SAM 3 drafted runner masks from a text prompt, which we
      corrected by hand in CVAT. The team then benchmarked 12 neural networks (YOLO26, DINOv3, U-Net, and SegFormer variants)
      in two controlled experiments: data augmentation raised detection for every model, and adding runner-free training
      images cut false alarms by 57% without hurting detection. The recommended model, YOLO26s, found 84.1% of runners,
      flagged only 1.0% of empty frames, and runs at 29 ms per frame. ME 744 project, University of Waterloo.`,
    category: "Robotics & AI",
    usage: [
      {
        title: "RealSense D405 / ROS 2",
        description:
          "Field data collection from a custom farm cart: ROS 2 camera drivers on a Jetson, three sensor setups compared, and 34,176 recorded frames filtered to 6,549 with optical flow.",
        icon: "ros",
      },
      {
        title: "SAM 3 + CVAT",
        description:
          "Text-prompted SAM 3 drafted runner masks for 2,064 frames; drafts were corrected by hand in CVAT to build the training and test labels.",
        icon: "labels",
      },
      {
        title: "PyTorch / Neural Networks",
        description:
          "Benchmarked 12 segmentation networks across 72+ training runs, comparing accuracy, false alarms, and speed for use on a moving cart.",
        icon: "pytorch",
      },
    ],
    metrics: [
      { value: "84.1%", label: "of runners found" },
      { value: "1.0%", label: "false alarms on empty frames" },
      { value: "6,549", label: "field frames collected" },
    ],
    media: { type: "image", src: strawberryCart },
    paper: "/strawberry_runner_report.pdf",
  },
  {
    slug: "astar-turtlebot",
    title: "A* Path Traversal for TurtleBot3",
    summary: "Occupancy-grid A* planning with AMCL + EKF localization and a custom path-following controller.",
    description: `Autonomous path planning and traversal for a TurtleBot3 in a simulated maze. A custom occupancy grid is
      generated from the Gazebo world and obstacles are inflated based on the robot's physical dimensions. A* finds the
      shortest collision-free path to a selected goal, and AMCL, EKF sensor fusion, TF transforms, and a custom
      path-following controller localize the robot and drive it along the path.`,
    category: "Robotics & AI",
    usage: [
      {
        title: "ROS 2",
        description: "Nodes for mapping, localization, path planning, and robot control.",
        icon: "ros",
      },
      {
        title: "Gazebo / RViz",
        description: "Simulated the TurtleBot3 and visualized maps, LiDAR data, localization, and planned paths.",
        icon: "gazebo",
      },
      {
        title: "Python",
        description: "A* planning, obstacle inflation, coordinate conversions, and path traversal.",
        icon: "python",
      },
    ],
    metrics: [
      { value: "100%", label: "goals reached in the maze", sample: true },
      { value: "<0.1 m", label: "final position error", sample: true },
    ],
    media: { type: "video", sources: [pathtraversalvideo], playbackRate: 2 },
    github: "https://github.com/syedwajihrizvi/astar",
  },
  {
    slug: "omnidirectional-robot",
    title: "Autonomous Omnidirectional Robot with LiDAR",
    summary: "A mecanum-wheeled capstone robot that follows paths imported from AutoCAD using LiDAR localization.",
    description: `An omnidirectional, mecanum-wheeled autonomous robot that can navigate any given path in an enclosed room,
      built as my 4th-year capstone project. The robot takes in a DXF file (coordinates exported from AutoCAD), plans the
      most efficient way to visit them, and uses its onboard LiDAR-based localization to follow the path through the room.`,
    category: "Robotics & AI",
    usage: [
      { title: "Python", description: "Programmed the Raspberry Pi in Python.", icon: "python" },
      { title: "Linux", description: "Ran and managed the robot's software on Raspberry Pi OS.", icon: "linux" },
      { title: "MATLAB", description: "Tuned controllers and plotted localization data.", icon: "matlab" },
    ],
    metrics: [
      { value: "±5 cm", label: "path-tracking error", sample: true },
      { value: "360°", label: "LiDAR localization" },
    ],
    media: { type: "video", sources: [paintVideoOne, paintVideoThree, paintVideoTwo] },
  },
  {
    slug: "hockey-robot",
    title: "Hockey Player Robot",
    summary: "A mobile manipulator that navigates, grabs a hockey stick, and shoots a puck using CLF/CBF control.",
    description: `A two-robot pass-and-shoot hockey task on DJI RoboMaster EP robots. Each robot autonomously navigates to a
      hockey stick platform, picks the stick up with its manipulator, and either passes the puck to its teammate or shoots
      it into the goal. Navigation uses a Near-Identity Diffeomorphism (NID) controller, with a quadratic program combining
      a Control Lyapunov Function for convergence and a Control Barrier Function to keep a 0.5 m safety radius from other
      robots. Over 20 randomized simulation runs every pass was received and 75% of shots scored; on hardware, unmodeled
      stick and puck friction dropped scoring to 10%, which pointed to closed-loop striking as the next step.`,
    category: "Robotics & AI",
    usage: [
      { title: "ROS 2", description: "Project nodes and communication with other robots.", icon: "ros" },
      { title: "Python", description: "Node logic and the control algorithms.", icon: "python" },
      { title: "Linux", description: "Ran and debugged the node graph across robots.", icon: "linux" },
    ],
    metrics: [
      { value: "75%", label: "goals scored in simulation" },
      { value: "100%", label: "passes received" },
      { value: "≤0.10 m", label: "arrival error over 40 trials" },
    ],
    media: { type: "video", sources: [ece687Video] },
    paper: "/hockey_robot_report.pdf",
  },
  {
    slug: "ball-and-beam",
    title: "Ball and Beam Balance",
    summary: "Cascaded discrete control of a ball on a servo-driven beam, with anti-stiction compensation.",
    description: `A classical control project that stabilizes and positions a steel ball on a double-rod beam driven by a DC
      servo through an inclined lever. An inner-loop discrete controller tracks motor gear position and an outer loop
      controls ball position in real time. Using continuous-to-discrete emulation and anti-stiction compensation, the
      system processes feedback from a resistive beam sensor and gear angle sensor on an Arduino.`,
    category: "Robotics & AI",
    usage: [
      {
        title: "MATLAB",
        description: "System identification, pole placement / lag compensator design, and discretization.",
        icon: "matlab",
      },
      {
        title: "Control Systems",
        description: "Cascaded inner/outer-loop control, discrete-time conversion, and stiction cancellation.",
        icon: "controls",
      },
      {
        title: "Simulink",
        description: "Modeled full system dynamics and verified closed-loop performance before hardware deployment.",
        icon: "simulink",
      },
    ],
    metrics: [
      { value: "<5 s", label: "settling time", sample: true },
      { value: "0", label: "steady-state error", sample: true },
    ],
    media: { type: "video", sources: [ballandbeamVideo], playbackRate: 2 },
  },
  {
    slug: "hirvo",
    title: "Hirvo",
    summary: "An AI-powered job search and recruitment platform with quick apply, AI matching, and in-app video calls.",
    description: `Hirvo started as a passion project to broaden my skills, and it quickly became something much bigger.
      It is an AI-powered job search and recruitment platform that streamlines every step of the hiring journey.
      Candidates can upload resumes, record video introductions, and connect directly with recruiters through chat or
      video calls. With Quick Apply, AI-driven job matching, and smart interview prep, Hirvo makes finding and landing
      your next opportunity faster and more personal, for job seekers and employers alike.`,
    category: "Software",
    usage: [
      { title: "Java", description: "Spring Boot backend.", icon: "java" },
      { title: "PostgreSQL", description: "Relational data model for users, jobs, and applications.", icon: "sql" },
      { title: "React Native", description: "Cross-platform mobile application.", icon: "react" },
    ],
    metrics: [
      { value: "Ongoing", label: "in active development" },
    ],
    media: { type: "image", src: hirvo },
    github: "https://github.com/syedwajihrizvi/hirvo",
    live: "https://hirvo.ca/",
  },
  {
    slug: "iphone-16",
    title: "iPhone 16",
    summary: "An Apple-inspired product site with interactive Three.js models and GSAP animations.",
    description: `An Apple-inspired website for the iPhone 16 and iPhone 16 Pro, with interactive 3D models built in Three.js and
      animations done with GSAP. You can change the size and color of each model, and the site works on mobile, tablet,
      laptop, and desktop.`,
    category: "Software",
    usage: [
      { title: "TypeScript", description: "Reusable, typed components.", icon: "typescript" },
      { title: "JavaScript", description: "Animation logic and effects.", icon: "javascript" },
      { title: "Three.js", description: "3D rendering of the iPhone 16 models.", icon: "threeJS" },
    ],
    media: { type: "image", src: iPhone16 },
    github: "https://github.com/syedwajihrizvi/iPhone16",
    live: "https://syed-rizvi-iphone-16.netlify.app/",
  },
  {
    slug: "iphone-15",
    title: "iPhone 15",
    summary: "A launch site with an Apple-style video carousel and configurable 3D models.",
    description: `A launch site for the iPhone 15 built with React, GSAP, Three.js, and Tailwind. It features a video carousel
      modeled on Apple's own site and interactive 3D models whose size and color can be changed.`,
    category: "Software",
    usage: [
      { title: "JavaScript", description: "React front end and animation logic.", icon: "javascript" },
      { title: "Three.js", description: "3D rendering of the iPhone 15 models.", icon: "threeJS" },
      { title: "Tailwind", description: "Reusable utility classes and styling.", icon: "tailwind" },
    ],
    media: { type: "image", src: iPhone15 },
    github: "https://github.com/syedwajihrizvi/iPhone15",
    live: "https://syed-rizvi-iphone-15.netlify.app/",
  },
  {
    slug: "airbnb",
    title: "Airbnb",
    summary: "A responsive, hand-built landing page tribute to the Airbnb brand.",
    description: `A responsive landing page inspired by the look and feel of the Airbnb brand, built with plain HTML, CSS, and
      vanilla JavaScript.`,
    category: "Software",
    usage: [
      { title: "HTML", description: "Semantic, responsive layout with grid and flexbox.", icon: "html" },
      { title: "CSS", description: "Hover effects, gradients, and shadows for visual feedback.", icon: "css" },
      {
        title: "JavaScript",
        description: "Auto-scroll, progress bars, and dynamic navbars and footers.",
        icon: "javascript",
      },
    ],
    media: { type: "image", src: airbnb },
    github: "https://github.com/syedwajihrizvi/Airbnb",
    live: "https://syed-rizvi-air-bnb-parody.netlify.app",
  },
];

export const projectPath = (p: Project) => `/projects/${p.slug}`;

/** Finds the project named by a path like /projects/hockey-robot. */
export const projectFromPath = (pathname: string) => {
  const [section, slug] = pathname.split("/").filter(Boolean);
  return section === "projects" && slug ? projects.find((p) => p.slug === slug) : undefined;
};

export const minorProjects: MinorProject[] = [
  {
    title: "Pint",
    description: "An Uber-style app with Google Maps and Stripe payments, built with React Native, Tailwind, Clerk, and NeonDB.",
    tools: ["typescript", "tailwind", "clerk"],
    github: "https://github.com/syedwajihrizvi/Pint",
  },
  {
    title: "Set",
    description: "An iOS card game built while taking Stanford's CS193p course, written in Swift with Xcode.",
    tools: ["swift", "xcode"],
    github: "https://github.com/syedwajihrizvi/Set",
  },
  {
    title: "Stock Web Scraper",
    description: "A Python scraper that gathers data to run a SWOT analysis on a company and help judge whether it's worth investing in.",
    tools: ["python", "excel"],
    github: "https://github.com/syedwajihrizvi/jaywatch",
  },
  {
    title: "ACC Controller for Cadillac Lyriq",
    description: "An Adaptive Cruise Control algorithm for the 2024 Cadillac Lyriq, developed for Cadillac with my university's alternative vehicle team.",
    tools: ["python"],
    github: "https://github.com/syedwajihrizvi/lyriq_acc",
  },
  {
    title: "MPC for Cadillac Lyriq",
    description: "A Model Predictive Controller that uses traffic-signal data to choose vehicle speed when approaching an intersection.",
    tools: ["python"],
    github: "https://github.com/syedwajihrizvi/lyriq_mpc",
  },
  {
    title: "Renty",
    description: "A movie-rental management app built with React, Express, and MongoDB while learning full-stack development.",
    tools: ["javascript", "mongodb", "html"],
    github: "https://github.com/syedwajihrizvi/renty",
  },
  {
    title: "Autonomous Banana Peeling Robot",
    description: "A first-year Arduino robot with 3D-printed parts that autonomously peels bananas — and it actually worked.",
    tools: ["arduino", "autocad"],
  },
];
