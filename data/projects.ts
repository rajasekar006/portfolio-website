import { LINKS } from "./links";

export type ProjectCategory = "AI" | "IoT" | "Blockchain" | "Web";

export interface Project {
  id: keyof typeof LINKS.projects;
  title: string;
  description: string;
  tech: string[];
  category: ProjectCategory;
  image: string;
}

export const PROJECTS: Project[] = [
  {
    id: "visionGuardAI",
    title: "VisionGuard-AI",
    description: "AI adversarial attack detection with local LLM integration.",
    tech: ["Python", "LLM", "Computer Vision"],
    category: "AI",
    image: "/projects/visionguard.jpg",
  },
  {
    id: "smartCanteen",
    title: "Smart Canteen Token Queue System",
    description: "Queue automation powered by n8n workflows.",
    tech: ["n8n", "Node.js", "Automation"],
    category: "Web",
    image: "/projects/canteen.jpg",
  },
  {
    id: "floodDetection",
    title: "Flood Detection System",
    description: "IoT-based early warning system for flood detection.",
    tech: ["IoT", "Embedded", "Sensors"],
    category: "IoT",
    image: "/projects/flood.jpg",
  },
  {
    id: "blueCarbon",
    title: "Blockchain-Based Blue Carbon Registry",
    description: "Decentralized registry built on Ethereum (Ganache).",
    tech: ["Solidity", "Ethereum", "Web3"],
    category: "Blockchain",
    image: "/projects/bluecarbon.jpg",
  },
  {
    id: "portfolioAssistant",
    title: "Interactive AI Portfolio Assistant",
    description: "AI chat assistant for interactive portfolio exploration.",
    tech: ["React", "AI", "TypeScript"],
    category: "AI",
    image: "/projects/assistant.jpg",
  },
];

export const FILTER_OPTIONS = ["All", "AI", "IoT", "Blockchain", "Web"] as const;
