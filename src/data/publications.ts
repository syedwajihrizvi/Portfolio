import introToAutonomousNavigation from "../assets/images/publications/intro_to_auto.webp";
import pathPlanning from "../assets/images/publications/path-planning.jpg";

export interface Publication {
  title: string;
  description: string;
  kind: "Technical Report" | "Article";
  venue: string;
  url: string;
  image?: string;
  authors?: string;
  highlights?: string[];
}

export const publications: Publication[] = [
  {
    title: "Low-Cost Agent Selection for Dual Franka Emika Panda Arms",
    description:
      "A diffusion policy trained on MoveIt demonstrations proposes trajectories for both arms at once, guided by differentiable forward kinematics, to decide which arm should perform each task.",
    kind: "Technical Report",
    venue: "ECE 780 Robot Learning · University of Waterloo",
    url: "/dual_panda_diffusion_report.pdf",
    authors: "H. Ahmad, S. Rizvi, I. Mann, J. Dahlke",
    highlights: ["0.16 s vs 0.38 s decision time", "96.2% hybrid success", "600 held-out tasks"],
  },
  {
    title: "Detecting Strawberry Runners in RGB Images",
    description:
      "Field images from a farm sensor cart, labelled with SAM 3 and CVAT, used to compare twelve neural networks for spotting strawberry runners, with controlled experiments on data augmentation and runner-free training images.",
    kind: "Technical Report",
    venue: "ME 744 Machine Learning for Engineering · University of Waterloo",
    url: "/strawberry_runner_report.pdf",
    authors: "H. Ahmad, C. Mi, K. Weir, S. Rizvi",
    highlights: ["84.1% of runners found", "1.0% false alarms", "57% fewer false alarms with negatives"],
  },
  {
    title: "Two-Robot Pass-and-Shoot Hockey with NID and CLF/CBF Control",
    description:
      "Two DJI RoboMaster EP robots grab hockey sticks, pass, and shoot a puck, using near-identity diffeomorphism control and a CLF/CBF quadratic program for collision-free navigation, validated in a custom ROS 2 simulator and on hardware.",
    kind: "Technical Report",
    venue: "ECE 687 · University of Waterloo",
    url: "/hockey_robot_report.pdf",
    authors: "S. Rizvi, G. Wu",
    highlights: ["75% goals in simulation", "100% passes received", "0.10 m arrival tolerance"],
  },
  {
    title: "Introduction to Autonomous Mobile Navigation via Turtlesim",
    description:
      "A hands-on guide to feedback linearization, NID control, and reactive barrier functions using ROS 2 and Turtlesim.",
    kind: "Article",
    venue: "Medium",
    url: "https://medium.com/@syedwajihrizvi2000/introduction-to-autonomous-mobile-navigation-via-turtlesim-e495cbd17614",
    image: introToAutonomousNavigation,
  },
  {
    title: "Application of A* and NID for Obstacle Avoidance in Turtlesim",
    description: "Combining A* path planning with near-identity diffeomorphism control to navigate obstacles in Turtlesim.",
    kind: "Article",
    venue: "Medium",
    url: "https://medium.com/@syedwajihrizvi2000/autonomous-robot-navigation-with-a-and-near-identity-diffeomorphism-in-ros-2-75d2f6328ec2",
    image: pathPlanning,
  },
];
