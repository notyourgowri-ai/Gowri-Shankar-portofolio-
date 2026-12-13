import { withBasePath } from "@/lib/basePath";

export type ProjectStatus = "Concept" | "Prototype" | "In Development" | "Completed";

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  category: string;
  filterKey: "cybersecurity" | "iot" | "embedded";
  status: ProjectStatus;
  image: string;
  imageAlt: string;
  imageTreatment: "dark" | "diagram";
  shortDescription: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  // Detailed Case Study Fields
  problemStatement: string;
  proposedSolution: string;
  architecture: string[];
  components: string[];
  myContribution: string;
  currentProgress: string;
  challenges: string[];
  futureImprovements: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: "mobile-cybershield",
    index: "01",
    title: "MobileCyberShield",
    category: "Cybersecurity / Mobile Concept",
    filterKey: "cybersecurity",
    status: "Concept",
    image: withBasePath("/projects/mobile-cybershield.jpg"),
    imageAlt:
      "MobileCyberShield mobile security interface concept featuring Dashboard, SMS Protection, URL Scanner, and Alerts",
    imageTreatment: "dark",
    shortDescription:
      "AI-assisted mobile scam protection concept designed to detect suspicious SMS messages, verify links, safeguard OTP workflows, and build scam awareness.",
    features: [
      "SMS protection",
      "Suspicious URL scanning",
      "Fraud detection",
      "OTP protection",
      "App security",
      "Threat alerts",
      "Security dashboard",
      "Awareness centre",
    ],
    technologies: ["Mobile Security", "URL Analysis", "Scam Detection", "UI Concept"],
    problemStatement:
      "Everyday smartphone users are frequently targeted by deceptive SMS phishing (smishing), spoofed payment links, and fraudulent OTP prompts without clear, unified warning cues before clicking.",
    proposedSolution:
      "A single, approachable mobile companion concept that brings SMS inspection, link verification, OTP caution alerts, app checks, and an awareness centre together into one streamlined protection dashboard.",
    architecture: [
      "Input Layer: Intercepted or user-submitted SMS text and URL strings routed to local heuristic inspection.",
      "Classification Concept: Rule and pattern-matching layer flagging suspicious domains, urgency cues, and impersonation patterns.",
      "Presentation Layer: High-clarity status dashboard, risk-color threat alert feed, and actionable 'Block Message' / 'Safe Link' cards.",
    ],
    components: [
      "Security Dashboard overview",
      "SMS Protection scanner view",
      "URL Scanner verification interface",
      "Fraud Detection & OTP Protection modules",
      "App Security & Threat Alerts chronological feed",
      "Digital Safety Awareness Centre",
    ],
    myContribution:
      "Conceptualized the end-to-end threat-prevention workflow, defined the 8 core security modules, and designed the multi-screen visual prototype exploring clarity under urgent scam scenarios.",
    currentProgress:
      "Concept & UI Architecture phase. No public GitHub repository or app store deployment has been published; functional backend classification engine is not yet built.",
    challenges: [
      "Balancing strong phishing warnings against false positives on legitimate transactional messages.",
      "Designing security alerts that remain immediately understandable to non-technical mobile users.",
    ],
    futureImprovements: [
      "Implement a Python-based prototype URL feature extractor and phishing pattern classifier.",
      "Test offline domain-spoofing heuristics and lightweight link-reputation verification pipelines.",
    ],
  },
  {
    slug: "smart-electrical-fault-localization",
    index: "02",
    title: "Smart Electrical Fault Localization",
    category: "IoT / Building Telemetry",
    filterKey: "iot",
    status: "Concept",
    image: withBasePath("/projects/smart-electrical-fault.png"),
    imageAlt:
      "Smart Electrical Fault Localization schematic depicting ESP32, INA219 sensors, DS18B20 temperature probes, 20x4 I2C LCD, buzzer, and LEDs",
    imageTreatment: "diagram",
    shortDescription:
      "IoT-based electrical fault monitoring and localization concept integrating ESP32, current and thermal sensors, local LCD diagnostics, and dashboard visualization.",
    features: [
      "ESP32-based monitoring concept",
      "Electrical sensor integration",
      "Abnormal reading detection",
      "Building fault identification",
      "Dashboard visualization",
    ],
    technologies: ["ESP32", "INA219", "DS18B20", "20x4 I2C LCD", "IoT Concept"],
    problemStatement:
      "In multi-room buildings, localized overcurrent spikes or thermal wiring anomalies often go unnoticed until a breaker trips globally, making it slow to pinpoint which specific zone triggered the fault.",
    proposedSolution:
      "An ESP32-centric zone monitoring architecture pairing room-by-room current sensors (INA219) and temperature probes (DS18B20) with immediate local LCD/LED/buzzer diagnostics and remote dashboard status reporting.",
    architecture: [
      "Sensing Tier: Dual INA219 current/power sensors (Room 1 & Room 2) via I2C and dual DS18B20 thermal sensors via 1-Wire with 4.7kΩ pull-up.",
      "Controller Tier: ESP32 microcontroller sampling electrical load and temperature baselines continuously.",
      "Alert & Visualization Tier: 20×4 I2C LCD ('Room 1: Normal / Room 2: Normal'), red/green status LEDs, buzzer, and conceptual building dashboard.",
    ],
    components: [
      "ESP32 Microcontroller",
      "INA219 Current & Power Modules (Room 1 & Room 2)",
      "DS18B20 Digital Temperature Sensors (Temp 1 & Temp 2) + 4.7kΩ Resistor",
      "20×4 Character I2C LCD Display",
      "Piezo Buzzer & Red/Green Indicator LEDs",
      "Regulated 5V Power Supply & Breadboard Distribution",
    ],
    myContribution:
      "Designed the hardware block topology, mapped sensor channels per building zone onto ESP32 I2C/GPIO interfaces, and documented the fault visualization logic.",
    currentProgress:
      "Concept & Circuit Schematic phase. Full physical multi-room installation and production telemetry benchmarks have not been deployed.",
    challenges: [
      "Assigning non-conflicting I2C addresses across multiple INA219 sensors and the 20×4 LCD module.",
      "Calibrating anomaly thresholds to distinguish harmless appliance startup surges from sustained electrical faults.",
    ],
    futureImprovements: [
      "Assemble and calibrate the two-zone breadboard bench test with controlled resistive loads.",
      "Build a live MQTT/WebSocket telemetry dashboard visualizing per-room current and temperature curves.",
    ],
  },
  {
    slug: "shadow",
    index: "03",
    title: "SHADOW",
    category: "Embedded Systems / Interactive Hardware",
    filterKey: "embedded",
    status: "Prototype",
    image: withBasePath("/projects/shadow.jpg"),
    imageAlt:
      "SHADOW ESP32-S3 voice-controlled assistant circuit schematic and working black compact prototype hardware unit",
    imageTreatment: "dark",
    shortDescription:
      "ESP32-S3 interactive voice assistant hardware prototype featuring wake-word activation, colour TFT touchscreen animations, speaker output, and five user profiles.",
    features: [
      "Voice activation",
      "Interactive display",
      "Custom animations",
      "Speaker and microphone integration",
      "Multiple user profiles",
    ],
    technologies: ["ESP32-S3", "MAX98357A", "TFT Touchscreen", "MicroSD", "Working Prototype"],
    problemStatement:
      "Dedicated microcontroller hardware often lacks personality and multi-user responsiveness, relying solely on headless serial logs rather than engaging physical audio-visual feedback.",
    proposedSolution:
      "A compact, self-contained ESP32-S3 desktop assistant unit integrating voice wake-word detection ('Shadow'), amplified I2S audio responses, microSD media playback, custom animated TFT graphics, and five customizable user profiles.",
    architecture: [
      "Core Compute: ESP32-S3 development board coordinating audio I/O, SPI touchscreen rendering, and microSD file reads on 3.3V power.",
      "Audio Pipeline: Microphone capture module paired with MAX98357A I2S digital audio amplifier driving an internal speaker.",
      "UI & Feedback Pipeline: Colour TFT touchscreen displaying custom Sharingan-inspired animations alongside physical enclosure LED indicators.",
    ],
    components: [
      "ESP32-S3 Development Board",
      "Microphone Module (Wake word: 'Shadow')",
      "MAX98357A Audio Amplifier & Speaker",
      "Colour TFT Touchscreen Display",
      "MicroSD Card Reader Module (audio/music playback)",
      "Status LEDs & Compact Custom Enclosure",
    ],
    myContribution:
      "Engineered the hardware integration schematic, assembled the compact prototype enclosure, wired audio/display peripherals, and structured profile-based interactive media feedback.",
    currentProgress:
      "Working Hardware Prototype documented in the project showcase. Currently an offline/local prototype rather than a mass-manufactured commercial product.",
    challenges: [
      "Managing SPI bus timing and RAM buffers between smooth TFT screen animations and concurrent audio playback.",
      "Packaging speaker acoustics, microphone placement, and 3.3V wiring cleanly inside a compact enclosure.",
    ],
    futureImprovements: [
      "Expand offline wake-word sensitivity and voice command dictionary.",
      "Add encrypted profile preferences and secure Wi-Fi companion telemetry.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
