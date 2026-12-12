export interface PrimaryNavItem {
  id: string;
  label: string;
  href: string;
  number: string;
}

export interface GroupedNavLink {
  id: string;
  label: string;
  href: string;
  description: string;
  keywords: string;
}

export interface NavGroupMenu {
  id: "explore" | "journey" | "community";
  label: string;
  summary: string;
  basePath: string;
  items: GroupedNavLink[];
}

export const MAIN_NAV_ITEMS: PrimaryNavItem[] = [
  { id: "home", label: "Home", href: "/#home", number: "01" },
  { id: "about", label: "About", href: "/#about", number: "02" },
  { id: "skills", label: "Skills", href: "/#skills", number: "03" },
  { id: "projects", label: "Projects", href: "/#projects", number: "04" },
  { id: "education", label: "Education", href: "/#education", number: "05" },
  { id: "contact", label: "Contact", href: "/#contact", number: "06" },
];

export const GROUPED_NAV_MENUS: NavGroupMenu[] = [
  {
    id: "explore",
    label: "Explore",
    summary: "Interactive labs, simulations & visual systems",
    basePath: "/explore",
    items: [
      {
        id: "exp-terminal",
        label: "Interactive Terminal",
        href: "/explore#terminal",
        description: "Execute safe portfolio inspection commands & discover hints",
        keywords: "terminal cli shell help about skills projects easter egg",
      },
      {
        id: "exp-simulator",
        label: "Project Simulator",
        href: "/explore#simulator",
        description: "Step-by-step simulations of MobileCyberShield, IoT & SHADOW",
        keywords: "simulator mobilecybershield electrical fault shadow demo",
      },
      {
        id: "exp-experiments",
        label: "Technical Experiments",
        href: "/explore#experiments",
        description: "C, Python, SQL, Networking, Cybersecurity & IoT notes",
        keywords: "experiments tech lab c python sql networking iot cybersecurity",
      },
      {
        id: "exp-radar",
        label: "Technology Radar",
        href: "/explore#radar",
        description: "Using, learning, exploring & interested technology map",
        keywords: "technology radar skills languages tools stack",
      },
      {
        id: "exp-graph",
        label: "Knowledge Graph",
        href: "/explore#graph",
        description: "Interactive conceptual relationships across systems & security",
        keywords: "knowledge graph nodes concepts programming networking",
      },
      {
        id: "exp-mystery",
        label: "Project Mystery",
        href: "/explore#mystery",
        description: "Guess confirmed portfolio projects from progressive clues",
        keywords: "project mystery game quiz clues reveal",
      },
    ],
  },
  {
    id: "journey",
    label: "Journey",
    summary: "Engineering thinking, process & roadmap",
    basePath: "/journey",
    items: [
      {
        id: "jrn-problem-solving",
        label: "Problem Solving",
        href: "/journey#problem-solving",
        description: "9-stage structured analysis across project architectures",
        keywords: "problem solving case study analysis limitations testing",
      },
      {
        id: "jrn-behind-build",
        label: "Behind the Build",
        href: "/journey#behind-build",
        description: "Idea-to-status build timeline & trade-offs",
        keywords: "behind the build timeline development stages challenges",
      },
      {
        id: "jrn-debugging",
        label: "Debugging Stories",
        href: "/journey#debugging",
        description: "Structured root-cause notes & code comparisons",
        keywords: "debugging stories root cause solution before after",
      },
      {
        id: "jrn-ideas",
        label: "Ideas Laboratory",
        href: "/journey#ideas",
        description: "Future engineering concepts with live status stages",
        keywords: "ideas laboratory future project concepts planning",
      },
      {
        id: "jrn-roadmap",
        label: "Future Roadmap",
        href: "/journey#roadmap",
        description: "Learning path, exploration goals & technical direction",
        keywords: "roadmap learning goals technologies explore",
      },
      {
        id: "jrn-changelog",
        label: "Changelog",
        href: "/journey#changelog",
        description: "Verified portfolio version history & improvements",
        keywords: "changelog updates versions releases fixes",
      },
    ],
  },
  {
    id: "community",
    label: "Community",
    summary: "Visitor voting & moderated guestbook",
    basePath: "/community",
    items: [
      {
        id: "com-voting",
        label: "Project Voting",
        href: "/community#voting",
        description: "Vote on upcoming project concepts to prioritize next",
        keywords: "project voting poll community upcoming ideas",
      },
      {
        id: "com-guestbook",
        label: "Guestbook",
        href: "/community#guestbook",
        description: "Leave a moderated note or social connection message",
        keywords: "guestbook digital note messages feedback",
      },
    ],
  },
];
