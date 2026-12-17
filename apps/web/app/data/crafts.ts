import { BrainCircuit, Cloud, Code, Compass, Rocket, Smartphone, Sparkles } from "lucide-react";
import type { Craft } from "./types";

const crafts: Craft[] = [
  {
    slug: "software",
    name: "Software Craft",
    icon: Code,
    summary: "The design and engineering of complex software systems, from architecture to the last line of code.",
    description: [
      "Software Craft is the discipline of building systems that stay understandable as they grow. Its practitioners design the architecture, shape the APIs and write the code that carries a business for years.",
      "Guild software craftsmen work across the stack. They are judged less by the frameworks they know than by the systems they leave behind: tested, documented and easy for the next team to change.",
    ],
    includes: ["Backend systems", "Frontend systems", "Full-stack development", "Application architecture", "API design"],
    responsibilities: ["System design", "Application architecture", "Implementation of scalable software"],
    image: "/imagery/watchmaking.webp",
  },
  {
    slug: "cloud",
    name: "Cloud Craft",
    icon: Cloud,
    summary: "Infrastructure, deployment and operational excellence for platforms that must not fall over.",
    description: [
      "Cloud Craft covers everything between a commit and a customer: the infrastructure, the pipelines and the operational habits that keep a platform fast and available.",
      "Cloud craftsmen treat infrastructure as a product. They automate what can be automated, measure what matters and design for the day something fails.",
    ],
    includes: ["Cloud architecture", "DevOps practices", "Platform engineering", "Distributed systems infrastructure"],
    responsibilities: ["Infrastructure design", "Deployment pipelines", "Platform scalability", "Operational reliability"],
    image: "/imagery/swordsmith.webp",
  },
  {
    slug: "intelligence",
    name: "Intelligence Craft",
    icon: BrainCircuit,
    summary: "Data-driven systems and applied artificial intelligence that earn their place in production.",
    description: [
      "Intelligence Craft turns data into decisions. Its practitioners build the pipelines, models and integrations that let a business predict, recommend and automate.",
      "The guild's standard is production, not prototypes: models that are monitored, explainable and worth what they cost to run.",
    ],
    includes: ["Machine learning systems", "AI integrations", "Data engineering", "Analytics platforms"],
    responsibilities: ["Predictive models", "Data pipelines", "AI system integration"],
    image: "/imagery/craftsman.png",
  },
  {
    slug: "native",
    name: "Native Craft",
    icon: Smartphone,
    summary: "Software built for specific devices and operating systems, with the performance users feel.",
    description: [
      "Native Craft is the discipline of building for the device in the user's hand. Its craftsmen know the platform SDKs, the performance budgets and the conventions each operating system expects.",
      "The result is software that feels at home: fast to start, smooth to scroll and respectful of the battery.",
    ],
    includes: ["iOS development", "Android development", "Device-native applications", "Platform SDK integrations"],
    responsibilities: ["High-performance device applications", "Native user experiences"],
    image: "/imagery/violin.webp",
  },
  {
    slug: "experience",
    name: "Experience Craft",
    icon: Sparkles,
    summary: "Brand identity, design systems and digital storytelling that give a product its character.",
    description: [
      "Experience Craft shapes how a product looks, reads and feels. Its practitioners build design systems, brand identities and the user experience architecture that ties them together.",
      "Guild designers work in the same repositories as the engineers. A design system is finished when it ships as code, not when the file is handed over.",
    ],
    includes: ["Product design", "Visual identity", "Design systems", "Brand communication"],
    responsibilities: ["Design systems", "User experience architecture", "Brand storytelling"],
    image: "/imagery/watchmaking.webp",
  },
  {
    slug: "delivery",
    name: "Delivery Craft",
    icon: Rocket,
    summary: "Leadership, execution and the steady hand that brings a project to a successful launch.",
    description: [
      "Delivery Craft is the discipline of getting the right thing shipped. Its practitioners lead teams, shape roadmaps and keep scope, time and quality in balance.",
      "Delivery craftsmen are the client's first contact in most guild engagements. They assemble the team and stay accountable until the work is live.",
    ],
    includes: ["Technical leadership", "Project delivery", "Product management", "Execution strategy"],
    responsibilities: ["Team leadership", "Roadmaps and planning", "Stakeholder communication"],
    image: "/imagery/swordsmith.webp",
  },
  {
    slug: "digital-consultancy",
    name: "Digital Consultancy",
    icon: Compass,
    summary: "Independent advice on technology strategy, architecture reviews and digital transformation.",
    description: [
      "Digital Consultancy is the craft of advising before building. Its practitioners review architectures, audit platforms and help leadership decide where technology should take the business next.",
      "Consultants draw on the whole guild. When a recommendation needs to be built, the craftsmen who can build it are already at the table.",
    ],
    includes: ["Technology strategy", "Architecture reviews", "Digital transformation", "Technical due diligence"],
    responsibilities: ["Assessments and audits", "Strategic roadmaps", "Build-versus-buy decisions"],
    image: "/imagery/craftsman.png",
  },
];

export { crafts };
