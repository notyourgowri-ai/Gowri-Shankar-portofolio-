export interface LabExperiment {
  id: string;
  tabLabel: string;
  language: string;
  title: string;
  objective: string;
  code: string;
  sampleOutput: string[];
  concepts: string[];
}

export const labExperiments: LabExperiment[] = [
  {
    id: "c-lab",
    tabLabel: "C Programming",
    language: "C",
    title: "Fixed-Buffer Header Frame Parser",
    objective:
      "Practicing safe bounded string/buffer inspection in C to prevent out-of-bounds reads when parsing simulated frame headers.",
    code: `#include <stdio.h>
#include <string.h>

#define MAX_HEADER 32

int validate_frame(const char *tag, size_t len) {
    char safe_buf[MAX_HEADER];
    if (!tag || len == 0 || len >= MAX_HEADER) {
        return 0; // Reject oversized or empty input
    }
    memcpy(safe_buf, tag, len);
    safe_buf[len] = '\\0';
    printf("[OK] Parsed frame header: %s (%zu bytes)\\n", safe_buf, len);
    return 1;
}

int main(void) {
    const char *sample = "NODE_01_AUTH";
    validate_frame(sample, strlen(sample));
    return 0;
}`,
    sampleOutput: [
      "$ gcc frame_check.c -Wall -Wextra -o frame_check",
      "$ ./frame_check",
      "[OK] Parsed frame header: NODE_01_AUTH (12 bytes)",
      "Exit code: 0 (bounds check verified)",
    ],
    concepts: ["Buffer Bounds Checking", "Defensive C", "Memory Safety"],
  },
  {
    id: "python-lab",
    tabLabel: "Python",
    language: "Python",
    title: "URL Heuristic Inspection Concept",
    objective:
      "Exploring URL structural patterns in Python—checking scheme safety, IP-literal hostnames, and suspicious keyword indicators.",
    code: `from urllib.parse import urlparse
import re

SUSPICIOUS_TOKENS = {"verify", "urgent", "login-update", "gift"}

def inspect_url(raw_url: str) -> dict:
    parsed = urlparse(raw_url.strip())
    host = parsed.hostname or ""
    flags = []

    if parsed.scheme != "https":
        flags.append("non_https_scheme")
    if re.match(r"^\\d+\\.\\d+\\.\\d+\\.\\d+$", host):
        flags.append("raw_ip_host")
    if any(tok in raw_url.lower() for tok in SUSPICIOUS_TOKENS):
        flags.append("phishing_keyword_cue")

    return {"host": host, "flags": flags, "review": bool(flags)}

print(inspect_url("http://192.168.1.44/verify-otp"))`,
    sampleOutput: [
      "$ python url_inspector.py",
      "{'host': '192.168.1.44', 'flags': ['non_https_scheme', 'raw_ip_host', 'phishing_keyword_cue'], 'review': True}",
    ],
    concepts: ["URL Parsing", "Heuristic Rules", "MobileCyberShield Research"],
  },
  {
    id: "sql-lab",
    tabLabel: "SQL",
    language: "SQL",
    title: "Parameterized Security Event Audit",
    objective:
      "Practicing structured relational queries for summarizing flagged alert categories without string concatenation.",
    code: `-- Alert telemetry lookup schema practice
CREATE TABLE IF NOT EXISTS security_events (
    event_id    INTEGER PRIMARY KEY,
    source_zone VARCHAR(32) NOT NULL,
    event_type  VARCHAR(48) NOT NULL,
    severity    VARCHAR(16) NOT NULL,
    logged_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Aggregate counts using structured grouping
SELECT
    source_zone,
    event_type,
    COUNT(*) AS total_events
FROM security_events
WHERE severity IN ('MEDIUM', 'HIGH')
GROUP BY source_zone, event_type
ORDER BY total_events DESC;`,
    sampleOutput: [
      "source_zone   | event_type          | total_events",
      "--------------+---------------------+-------------",
      "SMS_GATEWAY   | SUSPICIOUS_URL      | 4",
      "ROOM_02_NODE  | THERMAL_THRESHOLD   | 1",
    ],
    concepts: ["Schema Design", "Aggregation", "Query Safety"],
  },
  {
    id: "networking-lab",
    tabLabel: "Networking",
    language: "Networking",
    title: "Subnet & Packet Flow Inspection",
    objective:
      "Mapping CIDR subnet boundaries, default gateway resolution, and transport layer ports across local IoT segments.",
    code: `# Local Lab Topology Notes (192.168.10.0/26)
Network Address   : 192.168.10.0
Subnet Mask       : 255.255.255.192 (/26)
Usable Host Range : 192.168.10.1  ->  192.168.10.62
Broadcast Address : 192.168.10.63

# Observed Protocol Layer Separation
L2 (Data Link) -> MAC frame switching across local segment
L3 (Network)   -> IPv4 packet routing via gateway (.1)
L4 (Transport) -> TCP/UDP port isolation for device telemetry`,
    sampleOutput: [
      "[CIDR] 192.168.10.0/26 -> 62 usable host addresses",
      "[GATEWAY] 192.168.10.1 reachable",
      "[PORTS] Segregated telemetry service ports verified",
    ],
    concepts: ["CIDR Subnetting", "OSI Layers", "IoT Segmentation"],
  },
  {
    id: "matlab-lab",
    tabLabel: "MATLAB",
    language: "MATLAB",
    title: "Anomaly Threshold Envelope Simulation",
    objective:
      "Modeling baseline AC/DC sensor waveform boundaries in MATLAB to isolate overcurrent deviations.",
    code: `% Simulated current monitoring waveform check
t = 0:0.01:2;
baseline_amp = 1.25 + 0.08 * sin(2 * pi * 2 * t);
fault_spike  = baseline_amp;
fault_spike(t > 1.2 & t < 1.45) = 3.40;

threshold = 2.50;
fault_indices = find(fault_spike > threshold);
fprintf('Detected %d samples exceeding %.2f A threshold.\\n', ...
        numel(fault_indices), threshold);`,
    sampleOutput: [
      ">> fault_envelope_sim",
      "Detected 24 samples exceeding 2.50 A threshold.",
      "Window localized: t = 1.21s to 1.44s",
    ],
    concepts: ["Signal Modeling", "Threshold Detection", "Fault Localization"],
  },
];
