export interface JourneyStage {
  step: string;
  title: string;
  phase: string;
  description: string;
  focusPoints: string[];
}

export const journeyStages: JourneyStage[] = [
  {
    step: "01",
    title: "Programming Fundamentals",
    phase: "Foundation",
    description:
      "Developing disciplined problem-solving habits through C memory concepts and Python scripting logic.",
    focusPoints: ["C structured programming", "Python automation & parsing", "Logical debugging"],
  },
  {
    step: "02",
    title: "Networking Concepts",
    phase: "Infrastructure",
    description:
      "Understanding how packets traverse layers, how addresses and subnets behave, and how connected devices communicate.",
    focusPoints: ["Computer Networking", "TCP/IP & OSI layers", "SQL data structures"],
  },
  {
    step: "03",
    title: "Cybersecurity Fundamentals",
    phase: "Defense Lens",
    description:
      "Studying common attack vectors such as phishing and unsafe URLs while practicing preventive defensive concepts.",
    focusPoints: ["Threat awareness", "Phishing & scam patterns", "Secure software habits"],
  },
  {
    step: "04",
    title: "Practical Project Development",
    phase: "Applied Engineering",
    description:
      "Translating technical ideas into tangible concepts and working hardware builds across software and embedded microcontrollers.",
    focusPoints: ["MobileCyberShield concept", "Fault Localization schematic", "SHADOW ESP32-S3 prototype"],
  },
  {
    step: "05",
    title: "Continuous Technical Exploration",
    phase: "Ongoing Path",
    description:
      "Staying curious across emerging security challenges, hardware-software integration, and reliable systems design.",
    focusPoints: ["MATLAB modeling", "Git & GitHub workflows", "Iterative testing"],
  },
];

export interface CommandDimension {
  id: string;
  title: string;
  category: string;
  items: string[];
  note: string;
}

export const commandCentreDimensions: CommandDimension[] = [
  {
    id: "interests",
    title: "Technical Interests",
    category: "Core Curiosity",
    items: [
      "Cybersecurity & Network Security",
      "Mobile Security & Scam Detection",
      "IoT & Embedded Systems",
      "Hardware-Software Integration",
    ],
    note: "Spanning digital defense and physical electronics.",
  },
  {
    id: "categories",
    title: "Project Categories",
    category: "Build Tracks",
    items: [
      "Mobile Security (Concept)",
      "IoT Telemetry & Diagnostics (Concept)",
      "ESP32-S3 Interactive Hardware (Prototype)",
    ],
    note: "3 documented projects tracked with clear stage status.",
  },
  {
    id: "languages",
    title: "Programming Languages",
    category: "Confirmed Stack",
    items: ["C", "Python", "SQL (Query Language)"],
    note: "Only confirmed personal languages listed.",
  },
  {
    id: "tools",
    title: "Engineering Tools",
    category: "Daily Environment",
    items: ["Git", "GitHub", "Visual Studio Code", "MATLAB"],
    note: "Version control, IDE debugging, and technical computation.",
  },
  {
    id: "learning",
    title: "Active Learning Areas",
    category: "B.Tech CSE — Cyber Security",
    items: [
      "Cybersecurity Fundamentals",
      "Computer Networking Protocols",
      "Microcontroller Sensor Integration",
      "Secure Software Practices",
    ],
    note: "Karunya Institute of Technology · Tamil Nadu, India.",
  },
];
