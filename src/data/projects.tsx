import type { ReactNode } from "react";
import airbnb from "../assets/images/projects/airbnb/airbnb.webp";
import iPhone15 from "../assets/images/projects/apple/iPhone15.webp";
import iPhone16 from "../assets/images/projects/apple/iPhone16.webp";
import hirvo from "../assets/images/projects/hirvo/hirvo.webp";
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
import paintVideoOnePoster from "../assets/videos/posters/paint1.webp";
import paintVideoTwoPoster from "../assets/videos/posters/paint2.webp";
import paintVideoThreePoster from "../assets/videos/posters/paint3.webp";
import ballandbeamVideoPoster from "../assets/videos/posters/balance_beam.webp";
import ece687VideoPoster from "../assets/videos/posters/ece_687_video_1.5x.webp";
import pathtraversalvideoPoster from "../assets/videos/posters/path-traversal-turtlebot.webp";
import pandaVideoPoster from "../assets/videos/posters/panda_pick_place.webp";
import armVideoPoster from "../assets/videos/posters/arm_test.webp";
import dualPandaVideoPoster from "../assets/videos/posters/dual_panda_diffusion.webp";
import nflPlayCaller from "../assets/images/projects/ml/nfl_play_caller.webp";
import kittiYolo from "../assets/images/projects/ml/kitti_yolo.webp";
import kittiFasterRcnn from "../assets/images/projects/ml/kitti_faster_rcnn.webp";
import pedestrianMasks from "../assets/images/projects/ml/pedestrian_masks.webp";
import petSegmentation from "../assets/images/projects/ml/pet_segmentation.webp";
import petBreeds from "../assets/images/projects/ml/pet_breeds.webp";
import gtsrbSigns from "../assets/images/projects/ml/gtsrb_signs.webp";
import cifar10 from "../assets/images/projects/ml/cifar10_classifier.webp";
import statsbombLogo from "../assets/images/projects/ml/statsbomb-logo.png";

export interface Usage {
  title: string;
  description: string;
  icon: string;
}

export type ProjectCategory = "Robotics" | "Machine Learning" | "Software";

export interface VideoClip {
  src: string;
  /** Still frame shown while the clip loads. */
  poster: string;
}

export type ProjectMedia =
  | { type: "video"; clips: VideoClip[]; playbackRate?: number }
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
  /** Data credit shown at the bottom of the modal. Some sources also require their logo. */
  credit?: { logo?: { src: string; name: string }; text: ReactNode };
  /** Takes the full row in its section. */
  wide?: boolean;
}

/** Link used in data credits. */
const source = (label: string, href: string) => (
  <a className="link" href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

const kittiCredit = (
  <>
    Photos: {source("KITTI", "https://www.cvlibs.net/datasets/kitti/")}, Geiger, Lenz, and Urtasun, CVPR 2012 (
    {source("CC BY-NC-SA 3.0", "https://creativecommons.org/licenses/by-nc-sa/3.0/")}), with the model's predictions drawn
    on top. The image above is shared under the same license.
  </>
);
const petCredit = (
  <>
    Photos: {source("Oxford-IIIT Pet", "https://www.robots.ox.ac.uk/~vgg/data/pets/")}, Parkhi, Vedaldi, Zisserman, and
    Jawahar, CVPR 2012 ({source("CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/")}), cropped and with the
    model's predictions added. The image above is shared under the same license.
  </>
);

export interface MinorProject {
  title: string;
  description: string;
  tools: string[];
  github?: string;
}

export const projects: Project[] = [
  {
    slug: "dual-panda-diffusion",
    wide: true,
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
    category: "Robotics",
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
    media: { type: "video", clips: [{ src: dualPandaVideo, poster: dualPandaVideoPoster }] },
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
    category: "Robotics",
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
    media: { type: "video", clips: [{ src: armVideo, poster: armVideoPoster }] },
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
    category: "Robotics",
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
    media: { type: "video", clips: [{ src: pandaVideo, poster: pandaVideoPoster }], playbackRate: 4 },
    github: "https://github.com/syedwajihrizvi/6_dof",
  },
  {
    slug: "strawberry-runner-detection",
    wide: true,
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
    category: "Robotics",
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
    category: "Robotics",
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
    media: { type: "video", clips: [{ src: pathtraversalvideo, poster: pathtraversalvideoPoster }], playbackRate: 2 },
    github: "https://github.com/syedwajihrizvi/astar",
  },
  {
    slug: "omnidirectional-robot",
    title: "Autonomous Omnidirectional Robot with LiDAR",
    summary: "A mecanum-wheeled capstone robot that follows paths imported from AutoCAD using LiDAR localization.",
    description: `An omnidirectional, mecanum-wheeled autonomous robot that can navigate any given path in an enclosed room,
      built as my 4th-year capstone project. The robot takes in a DXF file (coordinates exported from AutoCAD), plans the
      most efficient way to visit them, and uses its onboard LiDAR-based localization to follow the path through the room.`,
    category: "Robotics",
    usage: [
      { title: "Python", description: "Programmed the Raspberry Pi in Python.", icon: "python" },
      { title: "Linux", description: "Ran and managed the robot's software on Raspberry Pi OS.", icon: "linux" },
      { title: "MATLAB", description: "Tuned controllers and plotted localization data.", icon: "matlab" },
    ],
    metrics: [
      { value: "±5 cm", label: "path-tracking error", sample: true },
      { value: "360°", label: "LiDAR localization" },
    ],
    media: { type: "video", clips: [{ src: paintVideoOne, poster: paintVideoOnePoster }, { src: paintVideoThree, poster: paintVideoThreePoster }, { src: paintVideoTwo, poster: paintVideoTwoPoster }] },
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
    category: "Robotics",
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
    media: { type: "video", clips: [{ src: ece687Video, poster: ece687VideoPoster }] },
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
    category: "Robotics",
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
    media: { type: "video", clips: [{ src: ballandbeamVideo, poster: ballandbeamVideoPoster }], playbackRate: 2 },
  },
  {
    slug: "nfl-play-caller",
    title: "NFL Play Caller",
    summary:
      "A generative model that invents run and pass plays for any game situation, trained on real NFL player tracking.",
    description: `Give it the down, distance, field position, score, and time left, and it draws four plays. A small classifier
      picks run or pass, then a conditional variational autoencoder with a learned prior generates the first three seconds
      of movement for all 11 offensive players. The dataset combines StatsBomb player tracking with nflverse play-by-play:
      14,228 plays from 124 games, split by game so that no game appears in both training and testing. On 12 games held
      back for one final test, it reconstructs real routes to within 1.18 yards RMSE, against 3.50 yards for always using
      the average run or pass play. It learned sensible habits from the data: teams that are behind or short on time pass
      more, and teams that are ahead run more. It suggests typical plays, not the best ones, and it does not know about
      the defense.`,
    category: "Machine Learning",
    usage: [
      {
        title: "PyTorch",
        description: "Built up from an autoencoder to a VAE to a conditional VAE, plus the run/pass classifier.",
        icon: "pytorch",
      },
      {
        title: "Conditional VAE",
        description: "A learned prior ties each sampled play to the game situation, so 3rd & 8 looks different from 3rd & 1.",
        icon: "network",
      },
      {
        title: "Gradio / Hugging Face",
        description: "Interactive demo where you set the situation and the model draws the plays.",
        icon: "huggingface",
      },
    ],
    metrics: [
      { value: "14,228", label: "real plays in the dataset" },
      { value: "1.18 yd", label: "route reconstruction error on unseen games" },
      { value: "11", label: "players drawn per play" },
    ],
    media: { type: "image", src: nflPlayCaller },
    live: "https://huggingface.co/spaces/syedrizvi786/nfl_play_caller",
    credit: {
      logo: { src: statsbombLogo, name: "StatsBomb" },
      text: (
        <>
          Data: {source("StatsBomb", "https://github.com/statsbomb/amf-open-data")} and{" "}
          {source("nflverse", "https://github.com/nflverse/nflverse-data")} (
          {source("CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/")}). A non-commercial learning project, not made
          or endorsed by StatsBomb, nflverse, or the NFL.
        </>
      ),
    },
    wide: true,
  },
  {
    slug: "road-detection-yolo",
    title: "Road Object Detection with YOLO",
    summary: "A fine-tuned YOLO26 that finds cars, people, and cyclists in street photos, about 7.5× faster than my Faster R-CNN.",
    description: "I fine-tuned a small YOLO26 model on KITTI street photos to find cars, vans, trucks, trams, pedestrians, and cyclists. I trained it on the same photos as my Faster R-CNN to compare them fairly. On 1,496 held-out photos it scores 0.57 mAP against 0.60, but takes 5 ms per photo instead of 38 ms and is about 16 times smaller. The trade-off shows on small, distant objects, where Faster R-CNN is clearly better. It was trained on daytime photos from one German city, so night and bad weather would be harder.",
    category: "Machine Learning",
    usage: [
      {
        title: "YOLO26 / Ultralytics",
        description: "Fine-tuned from COCO weights for 30 epochs on 5,985 photos.",
        icon: "pytorch",
      },
      {
        title: "Object Detection",
        description: "Converted KITTI's labels and compared both detectors on speed, size, and accuracy.",
        icon: "labels",
      },
      {
        title: "Gradio / Hugging Face",
        description: "Public demo that runs the model on your own photo.",
        icon: "huggingface",
      },
    ],
    metrics: [
      { value: "5 ms", label: "per photo on an RTX 4060" },
      { value: "0.57", label: "mAP on held-out photos" },
      { value: "2.5M", label: "parameters" },
    ],
    media: { type: "image", src: kittiYolo },
    live: "https://huggingface.co/spaces/syedrizvi786/kitti_yolo",
    credit: { text: kittiCredit },
    wide: true,
  },
  {
    slug: "road-detection-faster-rcnn",
    title: "Road Object Detection with Faster R-CNN",
    summary: "The slower, more accurate road detector, and the better one at spotting small, distant objects.",
    description: "A Faster R-CNN with a ResNet50 backbone, fine-tuned on KITTI street photos to find seven kinds of road users. On 1,496 held-out photos it reaches 0.60 mAP and 0.87 mAP50. It is slower and much larger than my YOLO model, but better at small, distant objects (0.53 against 0.41 mAP), which is where detecting early matters most on a road.",
    category: "Machine Learning",
    usage: [
      {
        title: "PyTorch / Torchvision",
        description: "Fine-tuned from COCO weights with my own training and evaluation loops.",
        icon: "pytorch",
      },
      {
        title: "Faster R-CNN",
        description: "Two-stage detector: propose regions first, then classify and refine each box.",
        icon: "labels",
      },
      {
        title: "Gradio / Hugging Face",
        description: "Public demo that runs the model on your own photo.",
        icon: "huggingface",
      },
    ],
    metrics: [
      { value: "0.60", label: "mAP on held-out photos" },
      { value: "0.87", label: "mAP50" },
      { value: "1,496", label: "held-out photos" },
    ],
    media: { type: "image", src: kittiFasterRcnn },
    live: "https://huggingface.co/spaces/syedrizvi786/kitti_faster_rcnn",
    credit: { text: kittiCredit },
  },
  {
    slug: "pedestrian-segmentation",
    title: "Pedestrian Segmentation",
    summary: "Finds every person in a street photo and gives each one their own box and mask.",
    description: "A Mask R-CNN fine-tuned on the Penn-Fudan pedestrian dataset, so people who stand close together still get separate masks. It was trained on only 120 photos, which works because it starts from COCO weights. It scores 0.83 box mAP and 0.76 mask mAP on 50 held-out photos. That is a small test set, so the scores are approximate, and crowds and distant people are still difficult.",
    category: "Machine Learning",
    usage: [
      {
        title: "PyTorch / Torchvision",
        description: "Fine-tuned from COCO weights for 5 epochs.",
        icon: "pytorch",
      },
      {
        title: "Mask R-CNN",
        description: "Adds a mask for each detected person on top of box detection.",
        icon: "labels",
      },
      {
        title: "Gradio / Hugging Face",
        description: "Public demo that runs the model on your own photo.",
        icon: "huggingface",
      },
    ],
    metrics: [
      { value: "0.83", label: "box mAP" },
      { value: "0.76", label: "mask mAP" },
      { value: "120", label: "training photos" },
    ],
    media: { type: "image", src: pedestrianMasks },
    live: "https://huggingface.co/spaces/syedrizvi786/pedestrian_masks",
    credit: { text: kittiCredit },
  },
  {
    slug: "traffic-sign-classifier",
    title: "Traffic Sign Classifier",
    summary: "A small CNN trained from scratch that recognizes 43 German traffic signs.",
    description: "A small convolutional network, trained from scratch with no pretrained weights, that recognizes 43 kinds of German traffic signs. With only 440 thousand parameters it reaches 99.0% accuracy on the 12,630 official test images. It classifies one cropped sign at a time and does not search for signs in a full street photo.",
    category: "Machine Learning",
    usage: [
      {
        title: "PyTorch",
        description: "Designed and trained the network from scratch for 20 epochs, with augmentation.",
        icon: "pytorch",
      },
      {
        title: "CNN",
        description: "TinyVGG-style layers on 64×64 images.",
        icon: "network",
      },
      {
        title: "Gradio / Hugging Face",
        description: "Public demo that runs the model on your own photo.",
        icon: "huggingface",
      },
    ],
    metrics: [
      { value: "99.0%", label: "test accuracy" },
      { value: "43", label: "sign types" },
      { value: "440K", label: "parameters" },
    ],
    media: { type: "image", src: gtsrbSigns },
    live: "https://huggingface.co/spaces/syedrizvi786/gtsrb_signs",
    credit: { text: (
        <>
          Photos: {source("GTSRB", "https://benchmark.ini.rub.de/gtsrb_dataset.html")}, Stallkamp, Schlipsing, Salmen, and Igel,
          Neural Networks, 2012.
        </>
      ) },
  },
  {
    slug: "pet-segmentation",
    title: "Pet Segmentation",
    summary: "A U-Net trained from scratch that outlines cats and dogs pixel by pixel.",
    description: "A U-Net trained from scratch on the Oxford-IIIT Pet dataset. It labels every pixel as pet, outline, or background, and reaches 88.5% pixel accuracy and 0.70 mean IoU on 3,669 test images. It works at 128×128, so fine details such as whiskers are lost.",
    category: "Machine Learning",
    usage: [
      {
        title: "PyTorch",
        description: "Built the network and trained it for 40 epochs with flips, rotation, scaling, and color changes.",
        icon: "pytorch",
      },
      {
        title: "U-Net",
        description: "Encoder and decoder with skip connections that carry fine detail across.",
        icon: "network",
      },
      {
        title: "Gradio / Hugging Face",
        description: "Public demo that runs the model on your own photo.",
        icon: "huggingface",
      },
    ],
    metrics: [
      { value: "88.5%", label: "pixel accuracy" },
      { value: "0.70", label: "mean IoU" },
      { value: "3,669", label: "test images" },
    ],
    media: { type: "image", src: petSegmentation },
    live: "https://huggingface.co/spaces/syedrizvi786/pet_segmentation",
    credit: { text: petCredit },
  },
  {
    slug: "pet-breed-classifier",
    title: "Pet Breed Classifier",
    summary: "Recognizes 37 cat and dog breeds with a fine-tuned EfficientNet-B4.",
    description: "An EfficientNet-B4 fine-tuned to tell 37 cat and dog breeds apart, many of which look very similar. It reaches 94.6% accuracy on 3,669 test images after training on about 100 photos per breed. It always picks one of its 37 breeds, so mixed breeds and other animals get a wrong answer.",
    category: "Machine Learning",
    usage: [
      {
        title: "PyTorch",
        description: "Transfer learning from ImageNet weights with label smoothing and augmentation.",
        icon: "pytorch",
      },
      {
        title: "EfficientNet-B4",
        description: "Retrained the last blocks and a new classifier.",
        icon: "network",
      },
      {
        title: "Gradio / Hugging Face",
        description: "Public demo that runs the model on your own photo.",
        icon: "huggingface",
      },
    ],
    metrics: [
      { value: "94.6%", label: "test accuracy" },
      { value: "37", label: "breeds" },
      { value: "3,669", label: "test images" },
    ],
    media: { type: "image", src: petBreeds },
    live: "https://huggingface.co/spaces/syedrizvi786/pet_breeds",
    credit: { text: petCredit },
  },
  {
    slug: "cifar10-classifier",
    title: "CIFAR-10 Classifier",
    summary: "Sorts tiny photos into 10 everyday classes with a fine-tuned EfficientNet-B2.",
    description: "An EfficientNet-B2 fine-tuned on CIFAR-10, a classic benchmark of 32×32 photos: airplanes, cars, birds, cats, deer, dogs, frogs, horses, ships, and trucks. It reaches 97.4% accuracy on the 10,000 test images.",
    category: "Machine Learning",
    usage: [
      {
        title: "PyTorch",
        description: "Transfer learning from ImageNet weights on all 50,000 training images.",
        icon: "pytorch",
      },
      {
        title: "EfficientNet-B2",
        description: "Retrained the last four blocks and a new classifier.",
        icon: "network",
      },
      {
        title: "Gradio / Hugging Face",
        description: "Public demo that runs the model on your own photo.",
        icon: "huggingface",
      },
    ],
    metrics: [
      { value: "97.4%", label: "test accuracy" },
      { value: "10", label: "classes" },
      { value: "10,000", label: "test images" },
    ],
    media: { type: "image", src: cifar10 },
    live: "https://huggingface.co/spaces/syedrizvi786/cifar10_classifier",
    credit: { text: (
        <>
          Photos: {source("CIFAR-10", "https://www.cs.toronto.edu/~kriz/cifar.html")}, Alex Krizhevsky, 2009.
        </>
      ) },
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

export type ProjectFilter = "All" | ProjectCategory;
export const projectFilters: ProjectFilter[] = ["All", "Robotics", "Machine Learning", "Software"];

/** Each filter has its own link, e.g. /projects/machine-learning. */
export const filterPath = (f: ProjectFilter) =>
  f === "All" ? "/projects" : `/projects/${f.toLowerCase().replace(/ /g, "-")}`;
export const filterFromPath = (pathname: string) => projectFilters.find((f) => filterPath(f) === pathname.replace(/\/$/, ""));

/**
 * Order for the "All" view: takes turns between categories so every type shows up early.
 * Full-width cards come first, which keeps the two-column rows even.
 */
export const mixedProjects: Project[] = [true, false].flatMap((wide) => {
  const groups = projectFilters.slice(1).map((c) => projects.filter((p) => p.category === c && !!p.wide === wide));
  const longest = Math.max(...groups.map((g) => g.length));
  return Array.from({ length: longest }, (_, i) => groups.flatMap((g) => g[i] ?? [])).flat();
});
