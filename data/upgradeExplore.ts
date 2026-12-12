export interface ShieldSamplePreset {
  id: string;
  label: string;
  channel: "SMS" | "URL";
  payload: string;
  expectedDisposition: "Flagged for Review" | "Clean Baseline";
}

export const mobileShieldSamples: ShieldSamplePreset[] = [
  {
    id: "smishing-ip-otp",
    label: "Suspicious OTP + Raw IP URL",
    channel: "SMS",
    payload:
      "URGENT: Account limited. Verify OTP immediately at http://198.51.100.42/verify-login to prevent suspension.",
    expectedDisposition: "Flagged for Review",
  },
  {
    id: "reward-lookalike",
    label: "Unverified Voucher Link",
    channel: "URL",
    payload:
      "http://claim-prize-voucher.example.net/urgent-confirm?token=demo123",
    expectedDisposition: "Flagged for Review",
  },
  {
    id: "benign-campus",
    label: "Standard HTTPS Campus Notice",
    channel: "URL",
    payload: "https://karunya.edu/academics/timetable-overview",
    expectedDisposition: "Clean Baseline",
  },
];

export interface ElectricalRoomPreset {
  id: string;
  label: string;
  room1CurrentA: number;
  room1TempC: number;
  room2CurrentA: number;
  room2TempC: number;
  description: string;
}

export const electricalZonePresets: ElectricalRoomPreset[] = [
  {
    id: "baseline-normal",
    label: "Normal Building Baseline",
    room1CurrentA: 1.18,
    room1TempC: 29.4,
    room2CurrentA: 1.42,
    room2TempC: 30.1,
    description:
      "Both zones operating safely below INA219 overcurrent (2.50 A) and DS18B20 thermal (45.0 °C) thresholds.",
  },
  {
    id: "room1-overcurrent",
    label: "Room 1 Overcurrent Surge",
    room1CurrentA: 3.45,
    room1TempC: 38.6,
    room2CurrentA: 1.35,
    room2TempC: 29.8,
    description:
      "Room 1 INA219 detects sustained current above 2.50 A threshold; ESP32 isolates Room 1 alert LED, buzzer, and LCD message.",
  },
  {
    id: "room2-thermal",
    label: "Room 2 Thermal Anomaly",
    room1CurrentA: 1.24,
    room1TempC: 30.2,
    room2CurrentA: 2.38,
    room2TempC: 51.2,
    description:
      "Room 2 DS18B20 probe crosses 45.0 °C thermal limit near rising load, highlighting the exact localized breaker branch.",
  },
];

export interface ShadowVoiceCommand {
  id: string;
  phrase: string;
  tftStateLabel: string;
  audioResponse: string;
  pipelineSteps: string[];
}

export const shadowVoiceProfiles = [
  { id: "p1", name: "Profile 01 · Study Desk", accentNote: "Balanced quiet alerts" },
  { id: "p2", name: "Profile 02 · Lab Bench", accentNote: "Diagnostics & quick status" },
  { id: "p3", name: "Profile 03 · Focus Session", accentNote: "Minimal visual animations" },
  { id: "p4", name: "Profile 04 · Audio Player", accentNote: "MicroSD track playback mode" },
  { id: "p5", name: "Profile 05 · Visitor Demo", accentNote: "Guided wake-word greeting" },
] as const;

export const shadowVoiceCommands: ShadowVoiceCommand[] = [
  {
    id: "wake-status",
    phrase: "Shadow, system status",
    tftStateLabel: "IRIS RING · DIAGNOSTIC SCAN",
    audioResponse:
      "ESP32-S3 core nominal. Profile active. MicroSD index and MAX98357A speaker ready.",
    pipelineSteps: [
      "Microphone module captures incoming vocal trigger envelope.",
      "Wake-word matcher confirms 'Shadow' activation keyword.",
      "Active user profile preferences fetched from local ESP32-S3 state.",
      "SPI TFT display switches to animated circular iris diagnostic frame.",
      "MAX98357A I2S amplifier synthesizes spoken unit summary via speaker.",
    ],
  },
  {
    id: "wake-audio",
    phrase: "Shadow, play lab briefing audio",
    tftStateLabel: "TFT SPECTRUM · MICROSD STREAM",
    audioResponse:
      "Reading audio track from MicroSD module through I2S DAC amplifier.",
    pipelineSteps: [
      "Microphone captures command frame under 3.3V clean rail filtering.",
      "Command router maps 'play' intent to MicroSD card storage reader.",
      "Audio stream buffered into I2S DMA pipeline cleanly alongside SPI frame updates.",
      "Colour TFT renders synchronized equalizer rings while LED pulses.",
    ],
  },
  {
    id: "wake-cyber-tip",
    phrase: "Shadow, share cybersecurity reminder",
    tftStateLabel: "SHIELD GLYPH · SECURITY BRIEF",
    audioResponse:
      "Verify sender domains before opening links, inspect unfamiliar OTP prompts, and keep embedded firmware segmented.",
    pipelineSteps: [
      "Wake-word engine triggers conversational reminder workflow.",
      "Profile tone adjustment checks active user preference index.",
      "TFT renders static security glyph motif without network dependency.",
      "Local audio output speaks concise defensive cyber hygiene note.",
    ],
  },
];

export type ExperimentCategory =
  | "C Programming"
  | "Python"
  | "SQL"
  | "Computer Networking"
  | "Cybersecurity Concepts"
  | "IoT and Hardware";

export interface TechExperimentItem {
  id: string;
  category: ExperimentCategory;
  title: string;
  description: string;
  objective: string;
  technologies: string[];
  code: string;
  outputOrExplanation: string;
  learningOutcome: string;
}

export const experimentCategories: ExperimentCategory[] = [
  "C Programming",
  "Python",
  "SQL",
  "Computer Networking",
  "Cybersecurity Concepts",
  "IoT and Hardware",
];

export const techExperiments: TechExperimentItem[] = [
  {
    id: "exp-c-bounded-frame",
    category: "C Programming",
    title: "Bounded Header Frame Parser",
    description:
      "Explicit length-checked C string buffer copy designed to prevent out-of-bounds memory writes while decoding fixed-width telemetry headers.",
    objective:
      "Practice memory-safe C patterns without relying on unbounded string functions.",
    technologies: ["C", "Visual Studio Code"],
    code: `#include <stdio.h>
#include <string.h>

#define MAX_HEADER 32

int parse_header(const char *raw, size_t len) {
    char safe_buf[MAX_HEADER];
    if (!raw || len == 0 || len >= MAX_HEADER) return 0;
    memcpy(safe_buf, raw, len);
    safe_buf[len] = '\\0';
    printf("[PARSED] Header=%s Length=%zu\\n", safe_buf, len);
    return 1;
}`,
    outputOrExplanation:
      "Validates length < MAX_HEADER before memcpy and explicitly writes a null terminator at index len.",
    learningOutcome:
      "Reinforced why buffer boundary guards must precede every byte-copy operation in firmware and systems utilities.",
  },
  {
    id: "exp-python-url-inspector",
    category: "Python",
    title: "URL Structure & Phishing Heuristic Probe",
    description:
      "Exploratory Python script isolating URL scheme, raw IP hosts, and deceptive keyword cues for MobileCyberShield research.",
    objective:
      "Extract explainable structural risk signals from URL strings cleanly using standard-library modules.",
    technologies: ["Python", "urllib.parse", "re"],
    code: `from urllib.parse import urlparse
import re

def check_url(raw: str) -> list[str]:
    parsed = urlparse(raw.strip())
    flags = []
    if parsed.scheme != "https":
        flags.append("non_https")
    if re.match(r"^\\d+\\.\\d+\\.\\d+\\.\\d+$", parsed.hostname or ""):
        flags.append("raw_ip_address")
    if any(k in raw.lower() for k in ("verify", "urgent", "otp")):
        flags.append("social_engineering_keyword")
    return flags`,
    outputOrExplanation:
      "Returns human-readable indicator flags rather than opaque binary scores so alerts explain why a link looks suspicious.",
    learningOutcome:
      "Learned how modular, deterministic heuristics can complement future ML/pattern checks cleanly.",
  },
  {
    id: "exp-sql-event-queries",
    category: "SQL",
    title: "Structured Telemetry Alert Queries",
    description:
      "Normalized relational schema and grouped aggregation queries modeling alert summaries across zones.",
    objective:
      "Practice schema constraints, parameterized conditions, and clean relational grouping.",
    technologies: ["SQL"],
    code: `SELECT
    source_zone,
    event_type,
    COUNT(*) AS alert_count
FROM security_events
WHERE severity IN ('MEDIUM', 'HIGH')
GROUP BY source_zone, event_type
ORDER BY alert_count DESC;`,
    outputOrExplanation:
      "Groups simulated zone events by severity without dynamically interpolating untrusted user input into SQL strings.",
    learningOutcome:
      "Clarified how parameterized filtering and indexed grouping keep audit logs fast and injection-resistant.",
  },
  {
    id: "exp-net-subnet-plan",
    category: "Computer Networking",
    title: "Segmented /26 Local IoT Addressing",
    description:
      "CIDR address plan isolating local sensor nodes on a bounded broadcast domain separate from general client hosts.",
    objective:
      "Apply subnet calculations cleanly to reduce unintended traffic exposure across microcontroller lab devices.",
    technologies: ["Computer Networking", "CIDR / IPv4"],
    code: `Network Block : 192.168.10.0/26
Subnet Mask   : 255.255.255.192
Usable Hosts  : 192.168.10.1 -> 192.168.10.62 (62 addresses)
Broadcast     : 192.168.10.63`,
    outputOrExplanation:
      "Illustrates how mask bits determine host range size and gateway isolation on segmented lab networks.",
    learningOutcome:
      "Connected theoretical subnet math directly with IoT node segmentation principles.",
  },
  {
    id: "exp-sec-smishing-taxonomy",
    category: "Cybersecurity Concepts",
    title: "SMS Phishing & OTP Pressure Checklist",
    description:
      "Non-destructive defensive framework categorizing urgency triggers, spoofed links, and fraudulent verification flows.",
    objective:
      "Translate common consumer scam patterns into clear prevention cues for everyday smartphone users.",
    technologies: ["Cybersecurity Fundamentals", "Mobile Security Concept"],
    code: `[Defensive Inspection Checklist]
1. Urgency Pressure   -> Fake countdowns ("within 10 minutes")
2. Identity Impostor  -> Lookalike domains or raw IP URLs
3. Credential Request -> Unexpected OTP or PIN confirmation links`,
    outputOrExplanation:
      "Documents safe awareness checkpoints designed to guide alert wording without making alarmist false guarantees.",
    learningOutcome:
      "Showed that clear user explanation is as important as technical detection logic in mobile safety interfaces.",
  },
  {
    id: "exp-iot-fault-envelope",
    category: "IoT and Hardware",
    title: "Dual-Zone INA219 & DS18B20 Threshold Modeling",
    description:
      "MATLAB envelope check combined with ESP32 I2C / 1-Wire zone bus mapping for electrical fault isolation.",
    objective:
      "Distinguish momentary appliance startup spikes from sustained abnormal current and rising wiring heat.",
    technologies: ["MATLAB", "ESP32", "INA219", "DS18B20"],
    code: `t = 0:0.01:2;
baseline = 1.25 + 0.08 * sin(2 * pi * 2 * t);
fault = baseline;
fault(t > 1.2 & t < 1.45) = 3.40;
exceeded = find(fault > 2.50); % Flags sustained anomaly window`,
    outputOrExplanation:
      "Models how sampling persistence over consecutive cycles prevents single-sample sensor noise from triggering false alarms.",
    learningOutcome:
      "Linked signal threshold math in MATLAB to practical microcontroller sensor polling architecture.",
  },
];

export type RadarRing =
  | "Currently Using"
  | "Actively Learning"
  | "Exploring"
  | "Interested In";

export interface RadarEntry {
  id: string;
  name: string;
  ring: RadarRing;
  domain: string;
  description: string;
  relatedProjects: string[];
  editableNote: string;
}

export const radarRings: RadarRing[] = [
  "Currently Using",
  "Actively Learning",
  "Exploring",
  "Interested In",
];

export const technologyRadarEntries: RadarEntry[] = [
  {
    id: "radar-c",
    name: "C",
    ring: "Currently Using",
    domain: "Confirmed Language",
    description:
      "Structured systems logic, explicit memory bounds practice, and microcontroller programming foundations.",
    relatedProjects: ["SHADOW", "Smart Electrical Fault Localization"],
    editableNote: "Core undergraduate programming language.",
  },
  {
    id: "radar-python",
    name: "Python",
    ring: "Currently Using",
    domain: "Confirmed Language",
    description:
      "Rapid scripting, string/URL structural inspection concepts, and algorithmic problem solving.",
    relatedProjects: ["MobileCyberShield"],
    editableNote: "Used for prototype heuristics and experiments.",
  },
  {
    id: "radar-git",
    name: "Git",
    ring: "Currently Using",
    domain: "Engineering Tool",
    description:
      "Version control workflows, safe checkpoints, and tracking incremental technical experiments.",
    relatedProjects: ["Portfolio Architecture", "All Labs"],
    editableNote: "Daily development tool.",
  },
  {
    id: "radar-github",
    name: "GitHub",
    ring: "Currently Using",
    domain: "Engineering Tool",
    description:
      "Repository organization, documentation workflows, and publishing verified source builds.",
    relatedProjects: ["notyourgowri-ai Repositories"],
    editableNote: "Active code hosting platform.",
  },
  {
    id: "radar-vscode",
    name: "VS Code",
    ring: "Currently Using",
    domain: "Engineering Tool",
    description:
      "Primary workspace for C, Python, SQL scripting, and structured project editing.",
    relatedProjects: ["All Experiments & Prototypes"],
    editableNote: "Primary IDE.",
  },
  {
    id: "radar-matlab",
    name: "MATLAB",
    ring: "Currently Using",
    domain: "Engineering Tool",
    description:
      "Technical computation, waveform envelope checks, and academic engineering modeling.",
    relatedProjects: ["Smart Electrical Fault Localization"],
    editableNote: "Applied in signal threshold studies.",
  },
  {
    id: "radar-sql",
    name: "SQL",
    ring: "Actively Learning",
    domain: "Confirmed Technical Knowledge",
    description:
      "Relational schema modeling, structured queries, filtering, and query hygiene against injection flaws.",
    relatedProjects: ["Security Event Audit Notes"],
    editableNote: "Core B.Tech coursework & practice.",
  },
  {
    id: "radar-networking",
    name: "Computer Networking",
    ring: "Actively Learning",
    domain: "Confirmed Technical Knowledge",
    description:
      "OSI & TCP/IP protocol models, CIDR subnetting, routing behavior, and network traffic awareness.",
    relatedProjects: ["Local IoT Segmentation Notes"],
    editableNote: "Foundational infrastructure knowledge.",
  },
  {
    id: "radar-cybersec",
    name: "Cybersecurity Fundamentals",
    ring: "Actively Learning",
    domain: "Degree Specialization",
    description:
      "Defensive mindset covering phishing patterns, scam protection concepts, and application security awareness.",
    relatedProjects: ["MobileCyberShield"],
    editableNote: "B.Tech CSE — Cyber Security specialization focus.",
  },
  {
    id: "radar-esp32",
    name: "ESP32 & ESP32-S3",
    ring: "Exploring",
    domain: "Embedded Hardware",
    description:
      "Connecting peripherals over I2C, SPI, 1-Wire, and I2S audio interfaces for tactile embedded prototypes.",
    relatedProjects: ["SHADOW", "Smart Electrical Fault Localization"],
    editableNote: "Prototyping hardware exploration.",
  },
  {
    id: "radar-iot-sensors",
    name: "IoT Sensor Telemetry",
    ring: "Exploring",
    domain: "Hardware-Software Integration",
    description:
      "Pairing INA219 electrical readings and DS18B20 temperature probes with clear diagnostic dashboards.",
    relatedProjects: ["Smart Electrical Fault Localization"],
    editableNote: "Concept schematic & monitoring workflows.",
  },
  {
    id: "radar-appsec",
    name: "Secure Software Patterns",
    ring: "Interested In",
    domain: "Future Exploration",
    description:
      "Input sanitization, least-privilege architecture, and reproducible security validation.",
    relatedProjects: ["Portfolio Contact/API Guardrails"],
    editableNote: "Long-term engineering interest.",
  },
  {
    id: "radar-mobile-sec",
    name: "Mobile Security Architecture",
    ring: "Interested In",
    domain: "Future Exploration",
    description:
      "On-device scam triage heuristics, permission hygiene, and approachable consumer warning interfaces.",
    relatedProjects: ["MobileCyberShield"],
    editableNote: "Area of continued exploration.",
  },
];

export interface KnowledgeNode {
  id: string;
  label: string;
  group: "Core Languages" | "Systems & Data" | "Security & Hardware";
  x: number;
  y: number;
  summary: string;
  concepts: string[];
  connectedIds: string[];
}

export const knowledgeGraphNodes: KnowledgeNode[] = [
  {
    id: "programming",
    label: "Programming",
    group: "Core Languages",
    x: 450,
    y: 95,
    summary:
      "Expressing logical problem breakdowns deterministically cleanly across software algorithms and embedded control.",
    concepts: ["Control Flow", "Modular Functions", "Data Validation"],
    connectedIds: ["c", "python", "software-dev", "os"],
  },
  {
    id: "c",
    label: "C",
    group: "Core Languages",
    x: 205,
    y: 175,
    summary:
      "Systems-focused language strengthening mental models of pointers, bounded memory buffers, and microcontroller execution.",
    concepts: ["Memory Bounds", "Structs & Arrays", "Firmware Logic"],
    connectedIds: ["programming", "os", "iot", "cybersecurity"],
  },
  {
    id: "python",
    label: "Python",
    group: "Core Languages",
    x: 695,
    y: 175,
    summary:
      "Readable high-level language used to test security heuristics, text/URL parsing, and automation prototypes.",
    concepts: ["URL Inspection", "Scripting", "Rapid Prototyping"],
    connectedIds: ["programming", "sql", "cybersecurity", "software-dev"],
  },
  {
    id: "os",
    label: "Operating Systems",
    group: "Systems & Data",
    x: 165,
    y: 345,
    summary:
      "Understanding processes, scheduling, I/O devices, memory isolation, and permission boundaries.",
    concepts: ["Processes", "Memory Safety", "Permissions"],
    connectedIds: ["programming", "c", "networking", "cybersecurity"],
  },
  {
    id: "sql",
    label: "SQL",
    group: "Systems & Data",
    x: 735,
    y: 345,
    summary:
      "Structured querying language organizing event histories cleanly while emphasizing parameterized query safety.",
    concepts: ["Relational Schemas", "Aggregations", "Safe Queries"],
    connectedIds: ["python", "software-dev", "cybersecurity"],
  },
  {
    id: "networking",
    label: "Computer Networking",
    group: "Systems & Data",
    x: 450,
    y: 255,
    summary:
      "How protocols, IP subnets, routers, and TCP/UDP ports connect distributed hosts and IoT hardware safely.",
    concepts: ["TCP/IP & OSI", "CIDR Subnetting", "Protocol Analysis"],
    connectedIds: ["os", "cybersecurity", "iot", "software-dev"],
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    group: "Security & Hardware",
    x: 560,
    y: 445,
    summary:
      "Protective lens tying code bounds, protocol traffic, phishing defense, and secure defaults together.",
    concepts: ["Smishing Defense", "Least Privilege", "Threat Awareness"],
    connectedIds: ["c", "python", "sql", "os", "networking", "iot"],
  },
  {
    id: "iot",
    label: "IoT",
    group: "Security & Hardware",
    x: 280,
    y: 445,
    summary:
      "Linking ESP32 / ESP32-S3 microcontrollers, physical sensors, local displays, and telemetry dashboards.",
    concepts: ["ESP32 / S3", "INA219 & DS18B20", "I2C / SPI / I2S"],
    connectedIds: ["c", "networking", "cybersecurity"],
  },
  {
    id: "software-dev",
    label: "Software Development",
    group: "Systems & Data",
    x: 450,
    y: 505,
    summary:
      "Combining version control (Git/GitHub), modular code structure, validation, and iterative UI/system testing.",
    concepts: ["Git & GitHub", "VS Code", "Modular Architecture"],
    connectedIds: ["programming", "python", "sql", "networking"],
  },
];

export interface MysteryChallengeItem {
  id: string;
  answerSlug: string;
  answerTitle: string;
  teaserClue: string;
  hints: string[];
  revealSummary: string;
  options: { slug: string; title: string }[];
}

const MYSTERY_OPTIONS = [
  { slug: "mobile-cybershield", title: "MobileCyberShield" },
  {
    slug: "smart-electrical-fault-localization",
    title: "Smart Electrical Fault Localization",
  },
  { slug: "shadow", title: "SHADOW" },
];

export const mysteryChallenges: MysteryChallengeItem[] = [
  {
    id: "mystery-shadow",
    answerSlug: "shadow",
    answerTitle: "SHADOW",
    teaserClue:
      "A compact physical unit listens quietly on a bench until a single spoken word wakes its colour screen and internal speaker.",
    hints: [
      "Powered by an ESP32-S3 board paired with a MAX98357A digital I2S amplifier.",
      "Supports custom animated TFT touchscreen feedback, MicroSD media playback, and five user profiles.",
      "Responds specifically to the wake word matching its crisp one-word name.",
    ],
    revealSummary:
      "SHADOW blends dual-core embedded audio playback, SPI display animation, and tactile personality inside one working hardware prototype.",
    options: MYSTERY_OPTIONS,
  },
  {
    id: "mystery-fault",
    answerSlug: "smart-electrical-fault-localization",
    answerTitle: "Smart Electrical Fault Localization",
    teaserClue:
      "Instead of shutting down blindly when wiring runs hot, two rooms watch both current draw and temperature independently.",
    hints: [
      "Combines dual INA219 current/power sensors with 1-Wire DS18B20 probes using a 4.7kΩ pull-up resistor.",
      "Outputs zone-specific status cleanly across a 20×4 character I2C LCD alongside indicator LEDs and a buzzer.",
      "Designed as an ESP32 building telemetry monitoring concept.",
    ],
    revealSummary:
      "Smart Electrical Fault Localization turns ambiguous breaker trips into zone-labeled electrical and thermal insight.",
    options: MYSTERY_OPTIONS,
  },
  {
    id: "mystery-cybershield",
    answerSlug: "mobile-cybershield",
    answerTitle: "MobileCyberShield",
    teaserClue:
      "Built for the tense 10 seconds before a user taps an unfamiliar link inside an urgent text message.",
    hints: [
      "Encompasses 8 unified modules including SMS Protection, URL Scanner, OTP Protection, and Threat Alerts.",
      "Pairs visual clarity on dangerous prompts with a beginner-friendly Awareness Centre.",
      "Focuses purely on mobile cybersecurity and scam prevention.",
    ],
    revealSummary:
      "MobileCyberShield organizes SMS screening, URL inspection, OTP caution, and awareness education into a cohesive mobile defense concept.",
    options: MYSTERY_OPTIONS,
  },
];
