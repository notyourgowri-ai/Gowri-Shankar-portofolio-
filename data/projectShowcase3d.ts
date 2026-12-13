export interface ShowcaseHotspot {
  id: string;
  code: string;
  label: string;
  role: string;
  description: string;
  position: [number, number, number];
  cameraPos: [number, number, number];
  target: [number, number, number];
  triggersExploded?: boolean;
}

export interface ProjectShowcaseSpec {
  slug: "mobile-cybershield" | "smart-electrical-fault-localization" | "shadow";
  title: string;
  subtitle: string;
  statusLabel: string;
  modelDisclaimer: string;
  defaultCameraPos: [number, number, number];
  defaultTarget: [number, number, number];
  overview: string;
  mainObjective: string;
  technologiesUsed: string[];
  importantComponents: string[];
  workingPrinciple: string;
  developmentStatus: string;
  keyFeatures: string[];
  supportsExplodedView: boolean;
  hotspots: ShowcaseHotspot[];
}

export const projectShowcases3d: Record<
  ProjectShowcaseSpec["slug"],
  ProjectShowcaseSpec
> = {
  "mobile-cybershield": {
    slug: "mobile-cybershield",
    title: "MobileCyberShield",
    subtitle: "AI-Assisted Mobile Scam Protection Concept",
    statusLabel: "Concept Showcase",
    modelDisclaimer:
      "3D product visualization illustrating the MobileCyberShield UI & conceptual protection modules (non-operational preview).",
    defaultCameraPos: [0.3, 0.35, 5.15],
    defaultTarget: [0, 0.05, 0],
    overview:
      "A mobile security concept uniting SMS screening, suspicious URL verification, OTP protection cues, app safety checks, and digital scam awareness in one approachable interface.",
    mainObjective:
      "Give everyday mobile users clear, timely scam warning indicators before clicking deceptive links or reacting to spoofed urgency prompts.",
    technologiesUsed: ["Mobile Security", "URL Analysis", "Scam Detection", "Python Heuristics Concept"],
    importantComponents: [
      "Edge-to-Edge Smartphone Concept Chassis",
      "Security Shield Module",
      "SMS Protection Scanner",
      "URL Verification Module",
      "Unified Alert Dashboard & Awareness Centre",
    ],
    workingPrinciple:
      "User-submitted or flagged SMS messages and links pass through rule and pattern screening (protocol checks, raw-IP host checks, urgency keywords) to surface plain-language risk cues inside the dashboard.",
    developmentStatus:
      "Concept & Multi-Screen UI Architecture stage. No production OS interception service or app store build has been released.",
    keyFeatures: [
      "SMS protection",
      "Suspicious URL scanning",
      "Fraud detection cues",
      "OTP protection alerts",
      "App security overview",
      "Threat alerts log",
      "Security dashboard",
      "Awareness centre",
    ],
    supportsExplodedView: true,
    hotspots: [
      {
        id: "smartphone",
        code: "01",
        label: "Smartphone",
        role: "Mobile Protection Interface",
        description:
          "Precision chamfered metallic-glass handset framing the dark cybersecurity dashboard concept and on-device interaction layer.",
        position: [0.0, 0.95, 0.14],
        cameraPos: [0.25, 0.4, 4.9],
        target: [0, 0.08, 0],
      },
      {
        id: "shield",
        code: "02",
        label: "Security Shield",
        role: "Digital Protection System",
        description:
          "Layered translucent purple-lavender 3D protection shield symbolizing active threat triage around the mobile boundary.",
        position: [-1.42, 0.52, 0.32],
        cameraPos: [-1.95, 0.75, 4.0],
        target: [-0.85, 0.3, 0.15],
      },
      {
        id: "sms-scanner",
        code: "03",
        label: "SMS Scanner",
        role: "Suspicious Message Detection",
        description:
          "Inspects text content for urgent OTP requests, impersonated banking language, and misleading action prompts.",
        position: [1.38, 0.68, 0.25],
        cameraPos: [1.8, 0.72, 3.85],
        target: [0.65, 0.38, 0.1],
      },
      {
        id: "url-scanner",
        code: "04",
        label: "URL Scanner",
        role: "Suspicious Link Analysis",
        description:
          "Examines embedded URLs for non-HTTPS schemes, raw IPv4 addresses, and deceptive subpaths prior to browser navigation.",
        position: [1.4, -0.35, 0.28],
        cameraPos: [1.85, -0.25, 3.85],
        target: [0.65, -0.2, 0.1],
      },
      {
        id: "security-dashboard",
        code: "05",
        label: "Security Dashboard",
        role: "Protection Status & Alerts",
        description:
          "Central screen unifying SMS inspection, URL scanner tiles, OTP caution alerts, and Awareness Centre navigation.",
        position: [0.0, -0.1, 0.18],
        cameraPos: [0.1, 0.0, 3.35],
        target: [0, -0.05, 0.05],
      },
    ],
  },
  "smart-electrical-fault-localization": {
    slug: "smart-electrical-fault-localization",
    title: "Smart Electrical Fault Localization",
    subtitle: "Two-Room IoT Building Monitoring Concept",
    statusLabel: "Concept Showcase",
    modelDisclaimer:
      "Conceptual architectural & circuit visualization modeled after the verified project diagram (simulated demonstration indicators only).",
    defaultCameraPos: [3.35, 2.55, 5.25],
    defaultTarget: [0, 0.35, 0.15],
    overview:
      "A miniature two-room building monitoring concept pairing zone-by-zone INA219 current measurement and DS18B20 temperature sensing with an ESP32 controller, 20×4 I2C LCD, indicator LEDs, and piezo buzzer.",
    mainObjective:
      "Pinpoint whether an electrical load surge or thermal anomaly originates inside Room 1 or Room 2 rather than masking fault identity behind a single global trip.",
    technologiesUsed: ["ESP32", "INA219", "DS18B20 (4.7kΩ Pull-Up)", "20×4 I2C LCD", "IoT Concept"],
    importantComponents: [
      "ESP32 Main Controller Module",
      "Dual INA219 Current & Power Sensors (Room 1 & Room 2)",
      "Dual DS18B20 Temperature Sensors + 4.7kΩ Resistor",
      "Two Independent Zone Ceiling Fan Loads",
      "20×4 Character I2C LCD, Buzzer & Red/Green Status LEDs",
    ],
    workingPrinciple:
      "The ESP32 reads Room 1 and Room 2 INA219 channels over I2C alongside DS18B20 thermal channels on a 1-Wire bus, displaying per-room status on the 20×4 I2C LCD and activating zone LED/buzzer warnings when simulated fault thresholds cross limits.",
    developmentStatus:
      "Circuit Schematic & Concept Visualization phase. Multi-room building installation and live mains integration have not been deployed.",
    keyFeatures: [
      "Dual-room independent monitoring",
      "Current + thermal anomaly correlation",
      "Localized 20×4 I2C LCD zone output",
      "Visual Red/Green LED & piezo alert deck",
      "Transparent inspection layout",
    ],
    supportsExplodedView: true,
    hotspots: [
      {
        id: "room-1",
        code: "01",
        label: "Room 1",
        role: "Electrical Monitoring Zone",
        description:
          "Left building bay equipped with its dedicated ceiling fan load branch, INA219 current loop, and DS18B20 thermal probe.",
        position: [-1.15, 0.72, 0.15],
        cameraPos: [-1.9, 1.55, 3.7],
        target: [-1.05, 0.5, 0],
      },
      {
        id: "room-2",
        code: "02",
        label: "Room 2",
        role: "Independent Monitoring Zone",
        description:
          "Right isolated bay monitored separately so sustained load increases or wiring heat pinpoints Room 2 independently.",
        position: [1.15, 0.72, 0.15],
        cameraPos: [1.9, 1.55, 3.7],
        target: [1.05, 0.5, 0],
      },
      {
        id: "esp32",
        code: "03",
        label: "ESP32",
        role: "Main Controller Unit",
        description:
          "Central ESP32 development board reading I2C current channels, 1-Wire temperatures, and driving LED, buzzer, and LCD diagnostics.",
        position: [0, 0.14, 1.48],
        cameraPos: [0.0, 1.15, 3.3],
        target: [0, 0.1, 1.3],
      },
      {
        id: "sensors",
        code: "04",
        label: "Sensors",
        role: "INA219 & DS18B20 Measurement",
        description:
          "Two blue INA219 current/power breakout boards paired with DS18B20 temperature probes and a 4.7kΩ pull-up resistor.",
        position: [-0.92, 0.16, 1.48],
        cameraPos: [-1.25, 1.05, 3.15],
        target: [-0.85, 0.1, 1.3],
      },
      {
        id: "fans",
        code: "05",
        label: "Fans",
        role: "Connected Electrical Loads",
        description:
          "Two ceiling fan assemblies modeling localized branch loads monitored independently inside Room 1 and Room 2.",
        position: [-1.05, 1.24, 0.0],
        cameraPos: [0.0, 2.25, 3.7],
        target: [0, 1.1, 0],
      },
      {
        id: "wiring",
        code: "06",
        label: "Wiring",
        role: "Electrical Distribution Routes",
        description:
          "Color-coded power, I2C, and sensor conduit lines routing between the base control deck and both room zones.",
        position: [0.0, 1.12, -0.58],
        cameraPos: [0.2, 2.25, 3.65],
        target: [0, 0.7, -0.25],
      },
      {
        id: "dashboard",
        code: "07",
        label: "Dashboard",
        role: "20×4 I2C LCD & Fault Alerts",
        description:
          "Backlit 20×4 character I2C LCD paired with piezo buzzer and Red/Green indicator LEDs showing Room 1 & Room 2 simulated status.",
        position: [1.05, 0.28, 1.46],
        cameraPos: [1.35, 1.1, 3.2],
        target: [0.95, 0.18, 1.3],
      },
    ],
  },
  shadow: {
    slug: "shadow",
    title: "SHADOW",
    subtitle: "ESP32-S3 Interactive Voice Assistant Prototype",
    statusLabel: "Working Prototype",
    modelDisclaimer:
      "3D product showcase modeled from the documented compact black SHADOW prototype & circuit layout (simulated demo display states inside browser).",
    defaultCameraPos: [2.1, 1.15, 4.65],
    defaultTarget: [0, 0.18, 0],
    overview:
      "A compact desk voice assistant prototype powered by ESP32-S3 featuring wake-word detection ('Shadow'), an animated Sharingan-inspired colour TFT display, MAX98357A audio output, MicroSD playback, and five user profiles.",
    mainObjective:
      "Unite responsive voice feedback, expressive graphical display states, and personal user profiles inside a tangible custom desktop electronics enclosure.",
    technologiesUsed: ["ESP32-S3", "MAX98357A I2S Amp", "Colour TFT Touchscreen", "MicroSD Module"],
    importantComponents: [
      "Angular Matte-Black Desktop Enclosure",
      "Front Colour TFT Touchscreen Display",
      "Internal ESP32-S3 Development Board",
      "Top-Mounted Microphone Module",
      "Internal Speaker & MAX98357A Amplifier + Perforated Grille",
      "Backlit Emblem Ring & Vertical Edge Status LEDs",
    ],
    workingPrinciple:
      "Vocal input from the top microphone triggers the 'Shadow' wake keyword on the ESP32-S3, updates profile-specific Sharingan animations on the SPI TFT screen, illuminates enclosure status LEDs, and outputs audio through the MAX98357A I2S amplifier.",
    developmentStatus:
      "Working Hardware Prototype documented in physical unit photos; showcased in browser using simulated Idle and Listening animation states.",
    keyFeatures: [
      "Voice wake-word activation ('Shadow')",
      "Sharingan-inspired animated TFT UI",
      "Five customizable user profiles",
      "MicroSD audio playback via MAX98357A",
      "Perforated grille & backlit emblem ring",
      "Compact desk hardware footprint",
    ],
    supportsExplodedView: true,
    hotspots: [
      {
        id: "main-device",
        code: "01",
        label: "Main Device",
        role: "Industrial Enclosure Design",
        description:
          "Custom beveled matte-black chassis with brushed chamfer edges housing display, audio hardware, and rear microSD/USB access cleanly.",
        position: [-1.18, -0.58, 0.72],
        cameraPos: [2.25, 1.15, 4.55],
        target: [0, 0.12, 0],
      },
      {
        id: "touchscreen",
        code: "02",
        label: "Touchscreen",
        role: "Front TFT Interface",
        description:
          "Framed four-screw colour TFT touchscreen displaying the rotating Sharingan-inspired iris graphic, active voice state, and user profile indicator.",
        position: [0.34, 0.08, 0.78],
        cameraPos: [0.35, 0.18, 3.2],
        target: [0.28, 0.06, 0.55],
      },
      {
        id: "esp32-s3",
        code: "03",
        label: "ESP32-S3",
        role: "Internal Main Controller",
        description:
          "Dual-core ESP32-S3 board mounted inside the chassis alongside MAX98357A audio amp and MicroSD storage (click highlights internal assembly).",
        position: [-0.36, 0.74, -0.12],
        cameraPos: [-2.15, 2.05, 3.95],
        target: [0, 0.42, 0.05],
        triggersExploded: true,
      },
      {
        id: "microphone",
        code: "04",
        label: "Microphone",
        role: "Top Voice Input Module",
        description:
          "Top-mounted acoustic windscreen capsule capturing vocal commands and wake-word triggers ('Shadow') clearly.",
        position: [0.0, 1.08, 0.08],
        cameraPos: [0.9, 1.75, 2.95],
        target: [0, 0.92, 0.05],
      },
      {
        id: "speaker",
        code: "05",
        label: "Speaker",
        role: "Audio Amplifier & Grille",
        description:
          "Internal driver fed by the MAX98357A I2S amplifier module, projecting clear speech and MicroSD playback audio through the front perforated vents.",
        position: [-0.82, -0.24, 0.75],
        cameraPos: [-1.45, -0.05, 3.1],
        target: [-0.75, -0.15, 0.55],
      },
      {
        id: "led",
        code: "06",
        label: "LED",
        role: "Status & Rim Illumination",
        description:
          "Circular emblem halo above the speaker grille and crisp vertical edge accent bars signaling Idle vs Listening demonstration modes.",
        position: [-0.82, 0.22, 0.75],
        cameraPos: [-1.45, 0.35, 3.0],
        target: [-0.78, 0.18, 0.58],
      },
      {
        id: "voice-assistant",
        code: "07",
        label: "Voice Assistant",
        role: "Interaction & Profile Workflow",
        description:
          "End-to-end conceptual interaction loop bridging vocal trigger -> profile selection (1–5) -> TFT eye animation -> spoken response.",
        position: [0.98, 0.55, 0.65],
        cameraPos: [1.75, 0.75, 3.7],
        target: [0.15, 0.15, 0.15],
      },
    ],
  },
};

export const projectShowcasesList: ProjectShowcaseSpec[] = [
  projectShowcases3d["mobile-cybershield"],
  projectShowcases3d["smart-electrical-fault-localization"],
  projectShowcases3d["shadow"],
];
