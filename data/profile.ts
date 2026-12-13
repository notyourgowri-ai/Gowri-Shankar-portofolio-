import { withBasePath } from "@/lib/basePath";

export interface EducationEntry {
  id: string;
  level: "College Education" | "School Education";
  institution: string;
  degree: string;
  location: string;
  specialization?: string;
  timeframe: string;
  summary: string;
  highlights: string[];
}

export interface TimelineMilestone {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  location: string;
  detail: string;
}

export const profile = {
  fullName: "S. Gowri Shankar",
  displayTitle: "S. GOWRI SHANKAR",
  monogram: "GS",
  identity: "Cybersecurity Enthusiast | Developer | Technology Explorer",
  location: "Tamil Nadu, India",
  heroIntro:
    "I am a Computer Science and Engineering student specialising in Cyber Security, interested in programming, computer networking, cybersecurity, and emerging technologies. I enjoy exploring technical concepts and developing practical software and hardware projects.",
  profileImage: withBasePath("/images/profile.jpg"),
  aboutIntro: [
    "I am S. Gowri Shankar, a Computer Science and Engineering student specialising in Cyber Security at Karunya Institute of Technology.",
    "Before beginning my engineering degree, I completed my schooling at Velammal Bodhi Campus in Kumbakonam, Tamil Nadu, India — where my curiosity for how computers, circuits, and digital systems operate first took shape.",
    "Today, my technical interests bridge software logic, computer networking, cybersecurity fundamentals, and embedded electronics using platforms such as ESP32 and ESP32-S3.",
    "I learn by deconstructing systems, understanding vulnerabilities and protective architectures, and building practical prototypes through steady testing and iteration.",
  ],
  aboutTimeline: [
    {
      id: "school-milestone",
      step: "01",
      title: "Velammal Bodhi Campus",
      subtitle: "School Education Foundation",
      location: "Kumbakonam, Tamil Nadu, India",
      detail:
        "Built analytical fundamentals in mathematics, computing logic, and scientific inquiry prior to university engineering studies.",
    },
    {
      id: "college-milestone",
      step: "02",
      title: "Karunya Institute of Technology",
      subtitle: "Engineering Campus Transition",
      location: "Tamil Nadu, India",
      detail:
        "Entered undergraduate engineering study focused on systems programming, databases, networking, and hands-on technical experimentation.",
    },
    {
      id: "degree-milestone",
      step: "03",
      title: "B.Tech – Computer Science and Engineering (Cyber Security)",
      subtitle: "Specialisation Track",
      location: "Ongoing Academic Journey",
      detail:
        "Combining C, Python, SQL, and Computer Networking with cybersecurity defense concepts, IoT architectures, and embedded hardware prototyping.",
    },
  ] satisfies TimelineMilestone[],
  interests: [
    "Cybersecurity Fundamentals",
    "Network Security",
    "Mobile & Scam Protection",
    "Application Security",
    "Internet of Things (IoT)",
    "Embedded Systems (ESP32 / ESP32-S3)",
    "Hardware & Software Integration",
    "Practical Systems Problem Solving",
  ],
  approach: [
    "Understanding technical mechanisms from first principles before implementing abstractions.",
    "Exploring common security threats alongside practical defensive safeguards.",
    "Connecting clean software workflows with physical microcontrollers and sensors.",
    "Iterating continuously through experimentation, debugging, and verification.",
  ],
  links: {
    github: {
      label: "GitHub" as const,
      url: "https://github.com/notyourgowri-ai",
      handle: "@notyourgowri-ai",
    },
    linkedin: {
      label: "LinkedIn" as const,
      url: "https://www.linkedin.com/in/gowri-shankar-9a1a35425/",
      handle: "gowri-shankar-9a1a35425",
    },
  },
  contact: {
    email: "notyourgowri@gmail.com",
    emailHref: "mailto:notyourgowri@gmail.com",
    gmailComposeHref: "https://mail.google.com/mail/?view=cm&fs=1&to=notyourgowri@gmail.com",
    formSubmitEndpoint: "https://formsubmit.co/ajax/notyourgowri@gmail.com",
    mobileDisplay: "+91 8667098722",
    mobileHref: "tel:+918667098722",
    whatsappDisplay: "+91 7708712030",
    whatsappHref: "https://wa.me/917708712030",
  },
  emailPlaceholder: {
    status: "Verified",
    display: "notyourgowri@gmail.com",
    note: "Contact form messages forward directly to notyourgowri@gmail.com, or reach out via Gmail compose, phone (+91 8667098722), or WhatsApp (+91 7708712030).",
  },
  education: [
    {
      id: "karunya-college",
      level: "College Education",
      institution: "Karunya Institute of Technology",
      degree: "B.Tech – Computer Science and Engineering (Cyber Security)",
      location: "Tamil Nadu, India",
      specialization: "Cyber Security",
      timeframe: "Current — Dates Editable",
      summary:
        "Undergraduate computer science program concentrating on cybersecurity principles, computer networking, programming in C and Python, and structured SQL data systems.",
      highlights: [
        "Core study in C, Python, SQL, and Computer Networking.",
        "Exploring threat awareness, mobile security concepts, and IoT systems.",
        "Applying concepts to embedded hardware prototypes with ESP32 and ESP32-S3.",
      ],
    },
    {
      id: "velammal-school",
      level: "School Education",
      institution: "Velammal Bodhi Campus",
      degree: "Higher Secondary & School Education",
      location: "Kumbakonam, Tamil Nadu, India",
      timeframe: "Completed Prior to B.Tech",
      summary:
        "Completed school education in Kumbakonam, developing structured mathematical reasoning and early enthusiasm for computing and electronics.",
      highlights: [
        "Strong grounding in core sciences and analytical problem solving.",
        "Early technical curiosity motivating engineering in Computer Science & Cyber Security.",
      ],
    },
  ] satisfies EducationEntry[],
  resume: {
    hasRealPdf: false,
    realPdfUrl: "",
    statusLabel: "Official Resume PDF Pending Upload",
    notice:
      "No official resume PDF has been supplied yet. Below is a live, verified summary compiled strictly from confirmed portfolio entries. Set resume.hasRealPdf = true in data/profile.ts once your PDF is placed in public/resume/.",
  },
} as const;
