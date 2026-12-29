import type { ReactNode } from "react";
import {
  SiTypescript,
  SiAppwrite,
  SiJavascript,
  SiMongodb,
  SiPython,
  SiLinux,
  SiMicrosoftexcel,
  SiSwift,
  SiXcode,
  SiHtml5,
  SiArduino,
  SiAutocad,
  SiTailwindcss,
  SiReact,
  SiStreamlit,
  SiClerk,
  SiRos,
  SiPytorch,
  SiRaspberrypi,
  SiDocker,
  SiGit,
  SiSpringboot,
  SiPostgresql,
  SiJenkins,
  SiExpress,
  SiSelenium,
  SiPostman,
  SiJira,
  SiVim,
  SiNumpy,
  SiCplusplus,
  SiStmicroelectronics,
  SiHuggingface,
} from "react-icons/si";
import { IoLogoCss3 } from "react-icons/io";
import { TbBrandThreejs, TbBrandCSharp, TbEaseInOutControlPoints, TbCube3dSphere, TbPolygon, TbTopologyStar3 } from "react-icons/tb";
import { PiFileSqlFill } from "react-icons/pi";
import { FaAws } from "react-icons/fa6";
import { FaJava } from "react-icons/fa";
import matlabimage from "../assets/images/projects/ballbeam/matlab_icon.png";
import simulinkimage from "../assets/images/projects/ballbeam/simulink.png";

type IconComponent = (props: { size?: string | number }) => ReactNode;

const icons: Record<string, IconComponent> = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  html: SiHtml5,
  css: IoLogoCss3,
  threeJS: TbBrandThreejs,
  tailwind: SiTailwindcss,
  mongodb: SiMongodb,
  python: SiPython,
  linux: SiLinux,
  excel: SiMicrosoftexcel,
  swift: SiSwift,
  xcode: SiXcode,
  arduino: SiArduino,
  autocad: SiAutocad,
  react: SiReact,
  "react-native": SiReact,
  stream: SiStreamlit,
  clerk: SiClerk,
  appwrite: SiAppwrite,
  "c#": TbBrandCSharp,
  sql: PiFileSqlFill,
  aws: FaAws,
  java: FaJava,
  controls: TbEaseInOutControlPoints,
  ros: SiRos,
  gazebo: TbCube3dSphere,
  pytorch: SiPytorch,
  raspberrypi: SiRaspberrypi,
  docker: SiDocker,
  git: SiGit,
  springboot: SiSpringboot,
  postgresql: SiPostgresql,
  jenkins: SiJenkins,
  express: SiExpress,
  selenium: SiSelenium,
  postman: SiPostman,
  jira: SiJira,
  vim: SiVim,
  numpy: SiNumpy,
  cplusplus: SiCplusplus,
  stm32: SiStmicroelectronics,
  labels: TbPolygon,
  huggingface: SiHuggingface,
  network: TbTopologyStar3,
};

const imageIcons: Record<string, string> = {
  matlab: matlabimage,
  simulink: simulinkimage,
};

/** Renders a technology icon. Vector icons inherit `currentColor`, so color them with CSS. */
export const renderIcon = (icon: string, size: string = "1.1rem"): ReactNode => {
  if (imageIcons[icon]) {
    return <img src={imageIcons[icon]} alt={icon} style={{ width: size, height: size, objectFit: "contain" }} />;
  }
  const Icon = icons[icon];
  return Icon ? <Icon size={size} /> : null;
};

export const hasIcon = (icon?: string) => !!icon && (icon in icons || icon in imageIcons);
