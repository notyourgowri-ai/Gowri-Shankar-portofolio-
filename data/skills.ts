export type SkillCategoryId = "programming" | "knowledge" | "tools";

export interface SkillItem {
  name: string;
  category: SkillCategoryId;
  categoryLabel: string;
  focus: string;
  application: string;
}

export interface SkillFilterTab {
  id: "all" | SkillCategoryId;
  label: string;
}

export const skillTabs: SkillFilterTab[] = [
  { id: "all", label: "All Capabilities" },
  { id: "programming", label: "Programming" },
  { id: "knowledge", label: "Technical Knowledge" },
  { id: "tools", label: "Tools" },
];

export const skillsList: SkillItem[] = [
  {
    name: "C",
    category: "programming",
    categoryLabel: "Programming",
    focus: "Systems & Structured Logic",
    application:
      "Low-level memory concepts, algorithmic exercises, and microcontroller programming foundations.",
  },
  {
    name: "Python",
    category: "programming",
    categoryLabel: "Programming",
    focus: "Scripting & Problem Solving",
    application:
      "Automation scripts, text/URL parsing prototypes, and foundational cybersecurity experimentation.",
  },
  {
    name: "SQL",
    category: "knowledge",
    categoryLabel: "Technical Knowledge",
    focus: "Relational Data Systems",
    application:
      "Schema definition, structured queries, filtering, and understanding query safety principles.",
  },
  {
    name: "Computer Networking",
    category: "knowledge",
    categoryLabel: "Technical Knowledge",
    focus: "Protocols & Traffic Flow",
    application:
      "IP addressing, OSI/TCP-IP layers, routing fundamentals, and how network communications operate.",
  },
  {
    name: "Cybersecurity Fundamentals",
    category: "knowledge",
    categoryLabel: "Technical Knowledge",
    focus: "Defense & Threat Awareness",
    application:
      "Phishing & scam prevention concepts, application/mobile hygiene, and secure-by-design thinking.",
  },
  {
    name: "Git",
    category: "tools",
    categoryLabel: "Tools",
    focus: "Version Control",
    application:
      "Tracking source changes, branching experiments, and maintaining clean commit history.",
  },
  {
    name: "GitHub",
    category: "tools",
    categoryLabel: "Tools",
    focus: "Code Hosting & Documentation",
    application:
      "Organizing repositories, documenting engineering concepts, and sharing open builds.",
  },
  {
    name: "Visual Studio Code",
    category: "tools",
    categoryLabel: "Tools",
    focus: "Development Environment",
    application:
      "Primary editor for C, Python, SQL scripting, debugging workflows, and project workspace management.",
  },
  {
    name: "MATLAB",
    category: "tools",
    categoryLabel: "Tools",
    focus: "Technical Computing",
    application:
      "Mathematical modeling, signal analysis experiments, and academic engineering computations.",
  },
];
