export interface ProblemSolvingCase {
  id: string;
  projectTitle: string;
  projectSlug: string;
  status: "Concept" | "Prototype";
  diagramTiers: { stage: string; detail: string }[];
  problem: string;
  whyItMatters: string;
  analysis: string;
  possibleSolutions: string[];
  selectedApproach: string;
  implementation: string;
  testing: string;
  limitations: string;
  futureImprovements: string;
}

export const problemSolvingCases: ProblemSolvingCase[] = [
  {
    id: "ps-cybershield",
    projectTitle: "MobileCyberShield",
    projectSlug: "mobile-cybershield",
    status: "Concept",
    diagramTiers: [
      { stage: "SMS / URL Input", detail: "Capture message & link structure" },
      { stage: "Heuristic Screen", detail: "Scheme, IP-host & urgency check" },
      { stage: "Risk Triage Card", detail: "Plain-language warning & safe action" },
      { stage: "Awareness Loop", detail: "Educate why pattern was flagged" },
    ],
    problem:
      "Deceptive SMS links and fake OTP prompts trick users into rapid clicks before they notice spoofed hostnames.",
    whyItMatters:
      "Financial credentials and one-time passcodes are compromised in seconds once someone is misled past normal caution.",
    analysis:
      "Technical scanners often output cryptic score numbers, whereas generic consumers need visual clarity tying SMS cues directly to suspicious link anatomy.",
    possibleSolutions: [
      "Minimal URL string matcher checking protocol and raw IP patterns only.",
      "Multi-module consumer companion integrating SMS inspection, URL scanner, OTP awareness, and dashboard alerts.",
    ],
    selectedApproach:
      "Designed an 8-module approachable safety concept pairing local structural checks with clear, anxiety-reducing action cues.",
    implementation:
      "Constructed visual architecture mockups covering Security Dashboard, SMS Protection, URL Scanner, Fraud Detection, OTP alerts, and Awareness Centre.",
    testing:
      "Validated logical scenarios through simulated Python URL inspection scripts and walkthrough concept reviews.",
    limitations:
      "Currently at UI and structural concept stage; live OS SMS interception hooks and production reputation APIs are not implemented.",
    futureImprovements:
      "Build an offline Python heuristic prototype module and test edge cases on harmless legitimate transactional templates.",
  },
  {
    id: "ps-fault",
    projectTitle: "Smart Electrical Fault Localization",
    projectSlug: "smart-electrical-fault-localization",
    status: "Concept",
    diagramTiers: [
      { stage: "Zone Sensors", detail: "INA219 current & DS18B20 temp" },
      { stage: "ESP32 Bus Control", detail: "I2C address separation & 1-Wire" },
      { stage: "Local Alerts", detail: "20x4 I2C LCD + LEDs + buzzer" },
      { stage: "Building Telemetry", detail: "Dashboard-ready fault state" },
    ],
    problem:
      "Traditional single-point breaker trips conceal whether the anomaly came from an electrical overload or localized wiring heat—and in which room.",
    whyItMatters:
      "Faster spatial localization shortens inspection downtime and catches gradual thermal warnings before wiring degrades.",
    analysis:
      "Combining electrical current sensing (INA219) with ambient/conductor thermal monitoring (DS18B20) provides stronger confidence per branch zone.",
    possibleSolutions: [
      "Centralized threshold meter without per-room differentiation.",
      "Dedicated ESP32 node polling per-room I2C current and 1-Wire temperature buses concurrently.",
    ],
    selectedApproach:
      "Mapped a dual-zone ESP32 schematic giving Room 1 and Room 2 distinct INA219 channels, DS18B20 probes, and instant 20×4 I2C LCD zone output.",
    implementation:
      "Drafted schematic wiring architecture, resistor pull-up layout (4.7kΩ for DS18B20), I2C bus sharing with LCD, and MATLAB anomaly envelope checks.",
    testing:
      "Tested waveform threshold math conceptually in MATLAB to avoid flagging brief harmless startup spikes.",
    limitations:
      "Remains an electrical monitoring circuit concept; multi-room physical installation and live high-voltage testing are unbuilt.",
    futureImprovements:
      "Wire low-voltage resistive bench tests with real INA219/DS18B20 sensors and stream room telemetry to a lightweight MQTT interface.",
  },
  {
    id: "ps-shadow",
    projectTitle: "SHADOW",
    projectSlug: "shadow",
    status: "Prototype",
    diagramTiers: [
      { stage: "Mic Activation", detail: "Listen for 'Shadow' wake cue" },
      { stage: "ESP32-S3 Core", detail: "Profile state & MicroSD I/O" },
      { stage: "SPI Visuals", detail: "Colour TFT eye/ring animations" },
      { stage: "I2S Audio", detail: "MAX98357A speaker response" },
    ],
    problem:
      "Basic embedded hobby builds remain silent or print cryptic serial text rather than feeling cohesive and interactive.",
    whyItMatters:
      "Synchronized hardware audio, display animations, and multi-profile memory transform microcontrollers into intuitive human-facing systems.",
    analysis:
      "Running SPI TFT animations concurrently with I2S DAC speaker playback requires clean memory management and non-conflicting pin assignments.",
    possibleSolutions: [
      "Single-purpose audio unit with only monochrome status LEDs.",
      "Dual-core ESP32-S3 build uniting microphone trigger, MAX98357A amplifier, TFT touchscreen, MicroSD storage, and user profiles.",
    ],
    selectedApproach:
      "Engineered a self-contained desktop hardware unit centered on ESP32-S3 with physical enclosure, touch display, speaker, and 5 switchable user profiles.",
    implementation:
      "Assembled physical hardware unit, wired TFT, MicroSD reader, mic, and MAX98357A over regulated 3.3V power, and loaded custom display animations.",
    testing:
      "Bench-verified physical power-on stability, display visuals, audio output path, and manual profile switching on prototype hardware.",
    limitations:
      "Offline desktop prototype reliant on local trigger logic rather than continuous cloud NLU models or commercial ruggedization.",
    futureImprovements:
      "Refine offline command variety and isolate profile preferences behind clean encrypted config files.",
  },
];

export interface BehindBuildStage {
  projectSlug: string;
  projectTitle: string;
  currentStatus: "Concept" | "Prototype";
  initialIdea: string;
  planning: string;
  technologySelection: string;
  developmentStages: string[];
  challenges: string[];
  improvements: string[];
  statusNote: string;
}

export const behindTheBuildEntries: BehindBuildStage[] = [
  {
    projectSlug: "mobile-cybershield",
    projectTitle: "MobileCyberShield",
    currentStatus: "Concept",
    initialIdea:
      "Inspired by how often everyday users pause uncertainly over SMS verification prompts and unfamiliar shortened URLs.",
    planning:
      "Broken down user protection into 8 clear views instead of burying safety checks in technical submenus.",
    technologySelection:
      "Focused on Python text/URL parsing concepts alongside clean high-contrast mobile UI layouts.",
    developmentStages: [
      "Stage 1: Identified common smishing cues (urgency, IP URLs, OTP tricks).",
      "Stage 2: Defined Dashboard, SMS Protection, URL Scanner, and Awareness screens.",
      "Stage 3: Explored lightweight URL inspection scripts in Python.",
    ],
    challenges: [
      "Explaining threat cues clearly without overwhelming non-technical users.",
      "Balancing conservative warnings with low false-positive confusion.",
    ],
    improvements: [
      "Expand Python rule prototyping and evaluate benign vs deceptive link structures.",
    ],
    statusNote: "Concept & UI flow completed; backend classification runtime remains planned.",
  },
  {
    projectSlug: "smart-electrical-fault-localization",
    projectTitle: "Smart Electrical Fault Localization",
    currentStatus: "Concept",
    initialIdea:
      "Combining embedded microcontroller interests with practical building maintenance safety diagnostics.",
    planning:
      "Designed around two isolated sample rooms so fault comparison across channels is immediately visible.",
    technologySelection:
      "Selected ESP32 for Wi-Fi/GPIO versatility, INA219 for clean digital current sensing, and DS18B20 for accurate digital thermal probes.",
    developmentStages: [
      "Stage 1: Mapped I2C address spacing for INA219 units + 20×4 LCD.",
      "Stage 2: Documented 1-Wire thermal bus with 4.7kΩ pull-up stability.",
      "Stage 3: Checked threshold curves conceptually in MATLAB.",
    ],
    challenges: [
      "Ensuring non-overlapping I2C addresses across shared peripheral lines.",
      "Differentiating brief appliance startup inrush from sustained wire overload.",
    ],
    improvements: [
      "Build controlled low-voltage bench setup to validate live LCD alert responsiveness.",
    ],
    statusNote: "Circuit schematic and concept architecture completed; physical wiring test planned.",
  },
  {
    projectSlug: "shadow",
    projectTitle: "SHADOW",
    currentStatus: "Prototype",
    initialIdea:
      "Wanted to build an interactive physical voice companion that felt alive right on the study desk.",
    planning:
      "Paired tactile display animations and physical speaker feedback with five individualized user profile slots.",
    technologySelection:
      "Chose ESP32-S3 for stronger DMA/multimedia headroom, MAX98357A for I2S digital audio clarity, TFT display, and MicroSD storage.",
    developmentStages: [
      "Stage 1: Drafted full 3.3V bus and pinout schematic around ESP32-S3.",
      "Stage 2: Wired speaker amplifier, microphone, TFT, and MicroSD card slot.",
      "Stage 3: Housed prototype inside compact black desk enclosure.",
    ],
    challenges: [
      "Routing mic, speaker, and SPI screen pins cleanly inside tight enclosure dimensions.",
      "Keeping animations smooth while streaming audio buffers from MicroSD.",
    ],
    improvements: [
      "Broaden offline command vocabulary and profile configuration security.",
    ],
    statusNote: "Physical bench prototype documented; ongoing software refinements remain modular.",
  },
];

export interface DebuggingStoryItem {
  id: string;
  tag: "Editable Lab Template" | "Prototype Architecture Note";
  title: string;
  context: string;
  problemEncountered: string;
  errorOrIssue: string;
  rootCause: string;
  investigation: string;
  solution: string;
  finalResult: string;
  whatILearned: string;
  beforeSnippet: string;
  afterSnippet: string;
}

export const debuggingStories: DebuggingStoryItem[] = [
  {
    id: "dbg-i2c-addressing",
    tag: "Editable Lab Template",
    title: "Multi-Sensor I2C Bus Address Collision Handling",
    context: "Smart Electrical Fault Localization — Multi-Room ESP32 Design (Editable Reference Entry)",
    problemEncountered:
      "Connecting two INA219 sensors and an I2C LCD onto a shared two-wire bus causes duplicate default addresses when A0/A1 solder bridges remain identical.",
    errorOrIssue: "I2C bus scan reports conflicting reads or mirrors Room 1 current into Room 2.",
    rootCause:
      "Multiple INA219 modules share default 0x40 slave address unless hardware address pins (A0/A1) are strapped uniquely.",
    investigation:
      "Reviewed ESP32 Wire address map (`0x40`, `0x41` for INA219 and `0x27` for PCF8574 LCD backpack) before wiring schematics.",
    solution:
      "Explicitly assign distinct hardware addresses (e.g., `0x40` for Room 1, `0x41` for Room 2, `0x27` for LCD) and run an initialization bus scan check.",
    finalResult:
      "Clear hardware addressing layout documented in project schematics (ready to expand with bench log captures).",
    whatILearned:
      "Verifying peripheral bus address uniqueness during schematic design prevents hard-to-trace runtime sensor overlap.",
    beforeSnippet: `// Both sensors instantiate on default 0x40 -> collision
Adafruit_INA219 room1(0x40);
Adafruit_INA219 room2(0x40);`,
    afterSnippet: `// Bridged A0 pad separates Room 2 bus identity
Adafruit_INA219 room1(0x40);
Adafruit_INA219 room2(0x41);`,
  },
  {
    id: "dbg-c-null-term",
    tag: "Editable Lab Template",
    title: "Missing Null-Terminator Guard on Fixed C Buffer",
    context: "C Programming Lab — Header Frame Validation Exercise",
    problemEncountered:
      "Copying raw bytes directly up to buffer capacity without reserving byte `N-1` risks over-reading past array bounds in `printf`.",
    errorOrIssue: "Trailing garbage characters printed or potential out-of-bounds read on max-length frame.",
    rootCause:
      "Checking `len <= MAX_HEADER` leaves zero room for the terminating `'\\0'` byte required by C string functions.",
    investigation:
      "Audited boundary condition with strict length (`len == MAX_HEADER`) inside VS Code test harness.",
    solution:
      "Tighten check to `len >= MAX_HEADER` and explicitly set `buf[len] = '\\0'` right after bounded `memcpy`.",
    finalResult: "All boundary inputs terminate cleanly or fail safely with exit code `0` guard.",
    whatILearned:
      "Off-by-one array checks in C create subtle memory hazards; always verify exact `MAX - 1` capacity before copying.",
    beforeSnippet: `if (len > MAX_HEADER) return 0; // Off-by-one risk
memcpy(safe_buf, raw, len);`,
    afterSnippet: `if (len == 0 || len >= MAX_HEADER) return 0;
memcpy(safe_buf, raw, len);
safe_buf[len] = '\\0';`,
  },
  {
    id: "dbg-shadow-spi-i2s",
    tag: "Prototype Architecture Note",
    title: "Separating TFT Display & Audio Buffer Pins on ESP32-S3",
    context: "SHADOW Prototype — Hardware & Timing Architecture",
    problemEncountered:
      "Concurrent SPI touchscreen updates, MicroSD reads, and MAX98357A I2S speaker streaming compete closely for GPIO and DMA bandwidth.",
    errorOrIssue:
      "Audio stutters if MicroSD reads block high-frequency TFT display redraws on shared SPI pins.",
    rootCause:
      "Synchronous blocking transfers on shared bus resources starve continuous I2S audio DMA frames.",
    investigation:
      "Separated I2S speaker clock/data rails cleanly from SPI display pins and buffered frame state transitions.",
    solution:
      "Throttle screen animation frame updates selectively during audio playback bursts and isolate 3.3V bus wiring cleanly.",
    finalResult:
      "Smooth synchronized visual animations alongside responsive spoken output inside compact enclosure.",
    whatILearned:
      "Timing isolation across hardware buses is essential when combining displays and digital audio on microcontrollers.",
    beforeSnippet: `// Blocking heavy UI full-screen fill each loop cycle
drawFullFrame();
readAudioChunk();`,
    afterSnippet: `// Keep audio buffer fed consistently; update dirty display regions
serviceAudioBuffer();
updateAnimatedRegionIfDue();`,
  },
];

export type IdeaStatus = "Idea" | "Planning" | "Prototype" | "In Development";

export interface IdeaConceptItem {
  id: string;
  title: string;
  status: IdeaStatus;
  shortDescription: string;
  problemAimedToSolve: string;
  proposedTechnologies: string[];
  possibleFeatures: string[];
}

export const ideasLabItems: IdeaConceptItem[] = [
  {
    id: "idea-packet-lens",
    title: "Packet Header Visualizer",
    status: "Planning",
    shortDescription:
      "Educational terminal and graphical visualizer breaking down IPv4, TCP, and UDP header fields interactively for students.",
    problemAimedToSolve:
      "Networking beginners struggle to connect hex wire dumps with bit-level protocol flags and port headers.",
    proposedTechnologies: ["Python", "Computer Networking", "Web UI"],
    possibleFeatures: [
      "Step-by-step flag decoding (SYN/ACK/FIN)",
      "Visual CIDR mask overlap sandbox",
      "Clean annotated learning cards",
    ],
  },
  {
    id: "idea-campus-quiz",
    title: "Smishing Awareness Trainer",
    status: "Idea",
    shortDescription:
      "Interactive safety challenge helping first-time smartphone users recognize urgency scams, fake KYC SMS, and lookalike links.",
    problemAimedToSolve:
      "Awareness advice alone fades fast; short harmless scenario quizzes reinforce careful link-checking habits.",
    proposedTechnologies: ["Python", "Mobile Security Concept", "SQL"],
    possibleFeatures: [
      "Daily mock SMS vs legitimate template pairs",
      "Explanation card showing red-flag indicators",
      "Zero tracking or invasive permissions",
    ],
  },
  {
    id: "idea-esp32-power-guard",
    title: "Dual-Channel ESP32 Telemetry Logger",
    status: "Planning",
    shortDescription:
      "Companion SQL-backed telemetry sink capturing bench INA219 and DS18B20 readings over segmented local Wi-Fi.",
    problemAimedToSolve:
      "Gives electrical fault localization concepts persistent trend logs across multi-hour test runs.",
    proposedTechnologies: ["ESP32", "Python", "SQL", "MATLAB"],
    possibleFeatures: [
      "Local SQLite/SQL log storage",
      "CSV export for MATLAB threshold calibration",
      "Zone anomaly timeline viewer",
    ],
  },
  {
    id: "idea-sql-sanitizer",
    title: "Parameterized SQL Query Trainer",
    status: "Idea",
    shortDescription:
      "Visual classroom sandbox comparing unsafe string concatenation against properly parameterized SQL statements.",
    problemAimedToSolve:
      "Makes SQL injection mechanics and prepared-statement defense immediately intuitive for beginners.",
    proposedTechnologies: ["SQL", "Python", "Cybersecurity Fundamentals"],
    possibleFeatures: [
      "Safe in-memory AST/parameter token highlighting",
      "Non-destructive query builder templates",
    ],
  },
];

export interface RoadmapHorizon {
  id: string;
  phase:
    | "Current Learning Goals"
    | "Upcoming Technical Goals"
    | "Planned Projects"
    | "Technologies to Explore"
    | "Long-Term Direction";
  focus: string;
  items: string[];
  note: string;
}

export const futureRoadmapPhases: RoadmapHorizon[] = [
  {
    id: "rm-current",
    phase: "Current Learning Goals",
    focus: "B.Tech CSE — Cyber Security Core",
    items: [
      "Deepen C systems fundamentals, pointers, and defensive memory practices.",
      "Build fluent Python scripting for log parsing, URL heuristics, and automation.",
      "Strengthen SQL schema reasoning and Computer Networking protocol fluency.",
    ],
    note: "Editable baseline — zero artificial completion dates implied.",
  },
  {
    id: "rm-upcoming",
    phase: "Upcoming Technical Goals",
    focus: "Practical Applied Labs",
    items: [
      "Assemble bench-level resistive sensor tests for Smart Electrical Fault Localization.",
      "Prototype an offline Python triage engine supporting MobileCyberShield URL rules.",
      "Document structured networking subnet labs with reproducible CLI walkthroughs.",
    ],
    note: "Focused on verifiable, hands-on engineering execution.",
  },
  {
    id: "rm-projects",
    phase: "Planned Projects",
    focus: "From Concept Toward Working Prototypes",
    items: [
      "Iterate SHADOW ESP32-S3 firmware modularity and offline command responsiveness.",
      "Explore local Packet Header Visualizer educational tooling.",
      "Connect ESP32 telemetry readings cleanly into structured SQL log tables.",
    ],
    note: "Prioritized incrementally alongside visitor community voting interest.",
  },
  {
    id: "rm-explore",
    phase: "Technologies to Explore",
    focus: "Curated Curiosity Stack",
    items: [
      "Lightweight embedded MQTT telemetry transport over segmented LANs.",
      "Application security threat modeling and structured code auditing workflows.",
      "Hardware-software boundary diagnostics between ESP32 peripherals and host monitors.",
    ],
    note: "Focused exploration without chasing fleeting hype.",
  },
  {
    id: "rm-longterm",
    phase: "Long-Term Direction",
    focus: "Defensive Engineering & Intelligent Systems",
    items: [
      "Bridge secure software development with resilient IoT and embedded hardware systems.",
      "Contribute practical open tools explaining cybersecurity concepts cleanly to others.",
      "Maintain disciplined engineering habits: understand systems deeply, test thoroughly, state status honestly.",
    ],
    note: "Karunya Institute of Technology undergraduate journey.",
  },
];

export type ChangelogCategory =
  | "New Features"
  | "Design Improvements"
  | "Project Additions"
  | "Technical Improvements"
  | "Bug Fixes";

export interface ChangelogEntry {
  version: string;
  dateLabel: string;
  category: ChangelogCategory;
  title: string;
  description: string;
  highlights: string[];
}

export const portfolioChangelog: ChangelogEntry[] = [
  {
    version: "v2.2.0",
    dateLabel: "2026-12-12",
    category: "New Features",
    title: "Interactive Systems, Engineering Journey & Community Upgrade",
    description:
      "Added Interactive Terminal launcher, safe Project Simulators, expanded 6-category Tech Experiments, Technology Radar, Knowledge Graph, Problem-Solving Case Studies, Behind the Build, Debugging Notes, Ideas Lab, Future Roadmap, Changelog, Project Mystery, Project Voting preview, Digital Guestbook preview, and grouped navigation.",
    highlights: [
      "Maintained 100% existing White + Purple aesthetic, Cormorant Garamond / DM Sans fonts, and original Hero 3D globe",
      "Enforced server validation & rate limits cleanly on /api/votes and /api/guestbook with honest preview storage labeling",
    ],
  },
  {
    version: "v2.1.0",
    dateLabel: "2026-12-12",
    category: "Design Improvements",
    title: "Hybrid 3D Cinematic Opening Sequence",
    description:
      "Implemented a lazy-loaded white-and-lavender particle universe converging into an obsidian-core 3D holographic globe, letter-by-letter Cormorant Garamond name reveal, radial light transition, bottom-right Skip Intro, and CSS/SVG fallback.",
    highlights: [
      "Batched Three.js LineSegments & clamped frame delta timing for smooth FPS",
      "Session persistence via sessionStorage with Footer Replay support",
    ],
  },
  {
    version: "v2.0.0",
    dateLabel: "2026-12-08",
    category: "Technical Improvements",
    title: "Deep Purple & White 3D Interactive Portfolio Upgrade",
    description:
      "Upgraded visual system to Deep Purple (#32145F), Purple (#8055D9), Lavender (#D7C3FF / #F3EDFF), and White (#FFFFFF), self-hosted Cormorant Garamond and DM Sans fonts, pure monochrome interactive Hero 3D globe, Tech Lab, Command Palette (Ctrl+K), and validated Contact API.",
    highlights: [
      "Preserved verified personal skills, education (Velammal Bodhi Campus & Karunya Institute of Technology), and authentic project stage statuses",
    ],
  },
  {
    version: "v1.0.0",
    dateLabel: "2026-12-05",
    category: "Project Additions",
    title: "Initial Portfolio Launch & Project Documentation",
    description:
      "Published core portfolio architecture showcasing MobileCyberShield, Smart Electrical Fault Localization schematic, and SHADOW ESP32-S3 working prototype.",
    highlights: [
      "Dedicated project detail routes and transparent Concept vs Prototype badges",
    ],
  },
];
