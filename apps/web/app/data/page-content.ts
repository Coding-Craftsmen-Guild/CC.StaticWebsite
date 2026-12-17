import type { ButtonColor, ButtonVariant } from "@repo/ui";
import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  ChevronRight,
  CloudIcon,
  CodeIcon,
  RocketIcon,
  SmartphoneIcon,
  SparklesIcon,
  Video,
} from "lucide-react";

// ─── Shared Types ────────────────────────────────────────────────────────────

export type ButtonData = {
  label: string;
  color?: ButtonColor;
  variant?: ButtonVariant;
  icon?: LucideIcon;
  href?: string;
  /** Opens this video in a popup instead of navigating. */
  videoSrc?: string;
};

export type CraftCardData = {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
};

export type PortfolioCardData = {
  tag: string;
  title: string;
  description: string;
  image?: string; // optional URL — falls back to CardImage placeholder
  href?: string;
};

export type PersonData = {
  name: string;
  role: string;
  bio: string;
  href?: string;
};

export type ReviewData = {
  text: string;
  reviewerName: string;
  reviewerTitle: string;
};

// ─── Hero ────────────────────────────────────────────────────────────────────

export const heroContent = {
  tag: "The Coding Craftsman Guild",
  heading: "We Engineer\nDigital Excellence.",
  paragraph:
    "A curated network of elite craftsmen specializing in software, cloud, design, and delivery.",
  buttons: [{
    label: "Explore our Crafts",
    variant: "filled",
    color: "primary" as ButtonColor,
    href: "/crafts",
  } satisfies ButtonData,
  {
    label: "Watch video",
    color: "neutral",
    icon: Video,
    videoSrc: "/imagery/ccg-hero_video.webm",
  } satisfies ButtonData],
  bgVideo: "/imagery/ccg-hero_video.webm",
};

// ─── History ─────────────────────────────────────────────────────────────────

export const historyContent = {
  tag: "History",
  heading: "The beauty of craftsmanship",
  paragraph:
    "Since ancient times, craftsmen have been revered for their dedication to quality, attention to detail, and mastery of their trade. They create with purpose, infusing their work with passion and skill. In a world of mass production, the craftsman stands as a beacon of individuality and excellence, reminding us of the value of true artistry and the human touch in everything we create.",
  button: {
    label: "Learn more about us",
    href: "/guild",
  } satisfies ButtonData,
  image: "/imagery/watchmaking.webp",
};

// ─── Our Crafts ───────────────────────────────────────────────────────────────

export const craftsContent = {
  tag: "Our Crafts",
  heading: "The Disciplines We Master.",
  paragraph:
    "Every skilled craftsman dedicates his time and effort to excel at his craft.\nBecause Craftsmanship is the quality that comes from creating with passion, care, and attention to detail.",
  cards: [
    {
      icon: CodeIcon,
      title: "Software Craft",
      href: "/crafts/software",
      description: "Engineering complex systems with precision and depth.",
    },
    {
      icon: CloudIcon,
      title: "Cloud Craft",
      href: "/crafts/cloud",
      description:
        "Architecting scalable, resilient infrastructure across modern cloud platforms.",
    },
    {
      icon: BrainCircuit,
      title: "Intelligence Craft",
      href: "/crafts/intelligence",
      description:
        "Applying AI and data intelligence to solve real-world business problems.",
    },
    {
      icon: SmartphoneIcon,
      title: "Native Craft",
      href: "/crafts/native",
      description:
        "Building high-performance native applications for mobile and desktop platforms.",
    },
    {
      icon: SparklesIcon,
      title: "Experience Craft",
      href: "/crafts/experience",
      description:
        "Crafting intuitive, beautiful interfaces that delight and engage users.",
    },
    {
      icon: RocketIcon,
      title: "Delivery Craft",
      href: "/crafts/delivery",
      description:
        "Streamlining pipelines and processes to ship quality products with confidence.",
    },
  ] satisfies CraftCardData[],
  button: {
    label: "Explore All Crafts",
    icon: ChevronRight,
    href: "/crafts",
  } satisfies ButtonData,
  bgImage: "/imagery/swordsmith.webp",
};

// ─── Portfolio ────────────────────────────────────────────────────────────────
// NOTE: Placeholder data — intended to be replaced by CMS/API content

export const portfolioContent = {
  tag: "Works",
  heading: "Works Created by the Guild.",
  paragraph:
    "Discover a showcase of projects crafted by our guild—ranging from robust enterprise platforms and cloud-native solutions to innovative mobile apps and immersive user experiences.\nEach work reflects our commitment to quality, creativity, and technical mastery, demonstrating the breadth and depth of our expertise across diverse industries and technologies.",
  cards: [
    {
      tag: "Cloud Craft",
      title: "Platform Architecture Overhaul",
      href: "/works/platform-architecture-overhaul",
      description:
        "A complete redesign and implementation of a scalable microservices architecture for a high-traffic e-commerce platform, improving performance by 40% and enabling seamless feature rollouts.",
    },
    {
      tag: "Intelligence Craft",
      title: "AI-Powered Supply Chain Optimization",
      href: "/works/ai-powered-supply-chain-optimization",
      description:
        "Intelligent automation system leveraging machine learning to optimize supply chain logistics, resulting in a 25% reduction in delivery times and a 15% decrease in operational costs.",
    },
    {
      tag: "Software Craft",
      title: "Multitenant SaaS Platform",
      href: "/works/multitenant-saas-platform",
      description:
        "Multitenant SaaS application built with a modular architecture, enabling rapid feature development and deployment while maintaining high code quality and scalability.",
    },
    {
      tag: "Native Craft",
      title: "Field Service Mobile App",
      href: "/works/field-service-mobile-app",
      description:
        "An offline-first native app for field technicians: job schedules, parts lookup and signed work orders that sync the moment a connection returns.",
    },
    {
      tag: "Experience Craft",
      title: "Komarov Experience Redesign",
      href: "/works/komarov-experience-redesign",
      description:
        "A comprehensive UX/UI redesign for a leading fintech app, resulting in a 30% increase in user engagement and a 20% boost in customer satisfaction scores.",
    },
    {
      tag: "Delivery Craft",
      title: "From idea to MVP in 3 months",
      href: "/works/from-idea-to-mvp-in-3-months",
      description:
        "Rapid development and deployment of a minimum viable product (MVP) for a startup, utilizing agile methodologies and CI/CD pipelines to go from concept to market-ready in just three months.",
    },
  ] satisfies PortfolioCardData[],
  button: {
    label: "Explore All Works",
    icon: ChevronRight,
    href: "/works",
  } satisfies ButtonData,
};

// ─── The Network ──────────────────────────────────────────────────────────────
// NOTE: Demo data — fictional craftsmen profiles

export const networkContent = {
  tag: "The Network",
  heading: "Meet the Craftsmen.",
  paragraph:
    "Our craftsmen are the heart of the Guild—seasoned experts in their fields, blending deep technical skill with a passion for quality and mentorship.\nEach brings a unique perspective and a relentless drive to elevate every project, ensuring that our collective work stands as a testament to true craftsmanship.",
  people: [
    {
      name: "Alex Rivers",
      href: "/members/alex-rivers",
      role: "Full-stack engineer",
      bio: "Full-stack engineer passionate about clean code, scalable systems, and mentoring. Alex architects robust apps, leads workshops, and champions best practices. He's known for thoughtful collaboration, problem-solving, and delivering future-proof solutions.",
    },
    {
      name: "Morgan Lee",
      href: "/members/morgan-lee",
      role: "Cloud Architect",
      bio: "Cloud architect specializing in resilient, secure infrastructure and DevOps. Morgan leads migrations, empowers teams, and demystifies cloud tech. Her holistic approach ensures scalable, cost-effective, and innovative solutions for every organization.",
    },
    {
      name: "Jamie Fox",
      href: "/members/jamie-fox",
      role: "Software Engineer",
      bio: "Polyglot developer and agile mentor focused on developer experience and team growth. Jamie builds modular codebases, drives agile adoption, and bridges technical and business needs. He's a trusted advisor and open-source contributor.",
    },
    {
      name: "Taylor Kim",
      href: "/members/taylor-kim",
      role: "Cloud Architect",
      bio: "DevOps and automation expert, Taylor champions CI/CD and cloud-native delivery. He builds scalable, self-healing infrastructure, optimizes pipelines, and fosters collaboration. Taylor's hands-on leadership accelerates modern software delivery.",
    },
    {
      name: "Samira Patel",
      href: "/members/samira-patel",
      role: "Experience Designer",
      bio: "UX/UI designer blending creativity and usability. Samira crafts intuitive interfaces, elevates user journeys, and brings digital products to life with a focus on accessibility and delight.",
    },
    {
      name: "Chris Novak",
      href: "/members/chris-novak",
      role: "Delivery Lead",
      bio: "Project delivery lead ensuring smooth launches and agile execution. Chris streamlines processes, coordinates teams, and drives projects from concept to completion with precision.",
    },
    {
      name: "Lena Zhou",
      href: "/members/lena-zhou",
      role: "Native Developer",
      bio: "Mobile and desktop app specialist. Lena builds high-performance native experiences, optimizes for speed and reliability, and adapts solutions for every platform.",
    },
  ] satisfies PersonData[],
  bgImage: "/imagery/craftsman.png",
};

// ─── Contact ──────────────────────────────────────────────────────────────────

export const contactContent = {
  label: "Connect with the Guild",
  headline: "Talk to a Craftsman.",
  text: "Every inquiry is handled directly by a specialist. No account managers. No gatekeeping. Just direct access to expert craftsmen.",
  submitLabel: "Message a Craftsman",
  subjectPlaceholder: "What can we help you with?",
  subjectOptions: [
    "Software Project",
    "Cloud Architecture",
    "AI Integration",
    "Product Design",
    "Delivery Consulting",
    "Consultation",
    "Partnership",
    "General Inquiry",
  ],
  trustIndicators: [
    "Direct response within 24 hours",
    "No commitment required",
  ],
  bgImage: "/imagery/violin.webp",
};

// ─── Reviews ──────────────────────────────────────────────────────────────────
// NOTE: Mix of real client quotes and placeholder reviews
// reviewerName/reviewerTitle are intentionally fixed — Maksim responds to all reviews

export const reviewsContent = {
  tag: "Reviews",
  heading: "What people say about us",
  paragraph:
    "Discover what our clients and partners have to say about their experience with the Coding Craftsman Guild. Our commitment to quality, collaboration, and results is reflected in their words.",
  reviews: [
    {
      text: "The Guild delivered beyond our expectations. Their attention to detail and technical expertise turned our vision into a robust, scalable product.",
      reviewerName: "Jordan Smith",
      reviewerTitle: "CTO, FinTech Innovations",
    },
    {
      text: "Working with the Guild was a game-changer. Their team was proactive, communicative, and truly invested in our success.",
      reviewerName: "Priya Desai",
      reviewerTitle: "Product Manager, HealthSync",
    },
    {
      text: "Great expérience with Maksim. Responsive, profound knowledge of Umbraco and expected results delivered within budget.",
      reviewerName: "Liam O'Connor",
      reviewerTitle: "Founder, EduNext",
    },
    {
      text: "Maksim helped us upgrade two of our websites based on the design prototypes that we provided. He did the development (front-end & back-end) and helped us deploy the applications. He is very responsive, communicates clearly and provides a quality service. We can recommend him without any hesitation and are willing to work with him on future projects.",
      reviewerName: "Sofia Martinez",
      reviewerTitle: "Head of Design, Komarov",
    },
    {
      text: "Reliable, innovative, and always professional. The Guild is our go-to partner for all things software and cloud.",
      reviewerName: "Markus Weber",
      reviewerTitle: "Operations Lead, SupplyPro",
    },
  ] satisfies ReviewData[],
  reviewerName: "Maksim Bogunovic",
  reviewerTitle: "Founder & Lead Developer",
};
