export interface VotingProjectCandidate {
  id: string;
  title: string;
  category: string;
  statusTag: "Idea" | "Planning" | "Prototype";
  summary: string;
  proposedStack: string[];
  initialCount: number; // Strictly 0 — never invent fake initial vote counts
}

export const votingCandidates: VotingProjectCandidate[] = [
  {
    id: "vote-packet-visualizer",
    title: "Packet Header Visualizer",
    category: "Computer Networking",
    statusTag: "Planning",
    summary:
      "Interactive packet breakdown sandbox illustrating IPv4/TCP flags, subnets, and port behavior cleanly step by step.",
    proposedStack: ["Python", "Computer Networking", "TypeScript UI"],
    initialCount: 0,
  },
  {
    id: "vote-smishing-trainer",
    title: "Smishing Awareness Trainer",
    category: "Cybersecurity Fundamentals",
    statusTag: "Idea",
    summary:
      "Short interactive scenario quiz helping smartphone users spot urgency tricks, fake OTP pages, and suspicious URLs.",
    proposedStack: ["Python", "Mobile Security Concept", "SQL"],
    initialCount: 0,
  },
  {
    id: "vote-esp32-logger",
    title: "ESP32 Fault Telemetry Logger",
    category: "IoT & Embedded Systems",
    statusTag: "Planning",
    summary:
      "Bench telemetry companion capturing simulated/real INA219 and DS18B20 streams into normalized SQL logs and MATLAB charts.",
    proposedStack: ["ESP32", "SQL", "MATLAB"],
    initialCount: 0,
  },
  {
    id: "vote-sql-sandbox",
    title: "Parameterized SQL Query Trainer",
    category: "Secure Software",
    statusTag: "Idea",
    summary:
      "Safe visual playground comparing vulnerable string-concatenated SQL vs properly parameterized prepared queries.",
    proposedStack: ["SQL", "Python", "AppSec"],
    initialCount: 0,
  },
];

export interface GuestbookModerationConfig {
  maxNameLength: number;
  maxMessageLength: number;
  maxUrlLength: number;
  modeNotice: string;
  backendSetupSteps: string[];
}

export const guestbookConfig: GuestbookModerationConfig = {
  maxNameLength: 60,
  maxMessageLength: 400,
  maxUrlLength: 180,
  modeNotice:
    "Moderation-first preview active: Submissions are server-validated, sanitized, rate-limited, and held for owner review before any public display.",
  backendSetupSteps: [
    "Connect a persistent PostgreSQL / Supabase / Upstash Redis store via server-side environment variables.",
    "Persist votes by anonymous hashed voter token + candidate ID with a UNIQUE constraint to prevent duplicate counting.",
    "Store guestbook entries with status = 'pending' by default and add an owner-authenticated review endpoint before returning status = 'approved' entries to GET /api/guestbook.",
  ],
};
