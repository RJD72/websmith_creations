import {
  FaArrowTrendUp,
  FaLaptopCode,
  FaMobileScreenButton,
  FaScrewdriverWrench,
} from "react-icons/fa6";

export { projects, testimonials, caseStudies } from "./portfolio/projects.js";

export const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
];

export const services = [
  {
    title: "Small-business websites",
    description:
      "Thoughtful design and responsive development that make your business look credible and help customers act with confidence.",
    icon: FaLaptopCode,
  },
  {
    title: "Redesigns and improvements",
    description:
      "A clearer, faster and more polished experience for websites that no longer represent the quality of the business behind them.",
    icon: FaArrowTrendUp,
  },
  {
    title: "Maintenance and support",
    description:
      "Dependable updates, practical guidance and ongoing care to keep your website useful after launch.",
    icon: FaScrewdriverWrench,
  },
  {
    title: "Mobile app prototypes",
    description:
      "Focused React Native and Expo prototypes that turn a mobile-app idea into something tangible and testable.",
    icon: FaMobileScreenButton,
  },
];

export const processSteps = [
  {
    title: "Discover",
    description:
      "We talk through your business, customers, goals and what the website needs to accomplish.",
  },
  {
    title: "Plan and design",
    description:
      "I organize the content and shape a visual direction that feels right for your business.",
  },
  {
    title: "Build and refine",
    description:
      "The design becomes a responsive website, with clear check-ins and room for practical feedback.",
  },
  {
    title: "Launch and support",
    description:
      "After final checks, your site goes live and you have a real person to contact when you need help.",
  },
];

export const skillGroups = [
  {
    title: "Front end",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
  },
  { title: "Mobile", items: ["React Native", "Expo"] },
  {
    title: "Back end and data",
    items: ["Node.js", "Express", "MongoDB", "SQL", "Firebase"],
  },
  {
    title: "Tools and deployment",
    items: ["Git", "Vite", "VS Code", "GitHub Pages"],
  },
];
