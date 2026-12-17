import type { LucideIcon } from "lucide-react";
import { ClipboardList, Compass, FileCheck2, Layers, Map as MapIcon, MonitorSmartphone, Route, Users } from "lucide-react";
import type { Stat } from "./types";

/** Content of the /discovery page: the paid first phase of every delivery engagement. */

interface DiscoveryCard {
  icon?: LucideIcon;
  title: string;
  description: string;
}

interface DiscoveryOption {
  name: string;
  duration: string;
  description: string;
  includes: string[];
}

interface DiscoveryContent {
  banner: { tag: string; title: string; subtitle: string; note: string };
  fit: { tag: string; heading: string; text: string; cards: DiscoveryCard[] };
  figures: { tag: string; heading: string; text: string; stats: Stat[] };
  process: { tag: string; heading: string; text: string; steps: Array<{ title: string; description: string }> };
  deliverables: { tag: string; heading: string; text: string; cards: DiscoveryCard[] };
  team: { tag: string; heading: string; text: string };
  proof: { tag: string; heading: string; text: string };
  cases: { tag: string; heading: string; text: string };
  options: { tag: string; heading: string; text: string; items: DiscoveryOption[]; note: string };
  faq: { tag: string; heading: string; text: string; items: Array<{ question: string; answer: string }> };
}

const discovery: DiscoveryContent = {
  banner: {
    tag: "Delivery craft",
    title: "Discovery",
    subtitle:
      "For teams with an idea, a deadline and a budget, but no plan yet. In two to four weeks a senior delivery lead, architect and designer turn it into a scoped, costed and tested plan you can build on, with us or without us.",
    note: "Fixed fee. If we build it together, the fee is credited to the first build phase.",
  },
  fit: {
    tag: "Who it is for",
    heading: "Is discovery the right first step?",
    text: "Product discovery pays off when the cost of building the wrong thing is higher than the cost of a few weeks of thinking. These are the situations we see most often.",
    cards: [
      {
        icon: Compass,
        title: "You have an idea, not a specification",
        description:
          "A new product, a new market or a new revenue line. Discovery turns the idea into user journeys, a scope and a first release you can defend.",
      },
      {
        icon: Route,
        title: "You are replacing a system that still runs the business",
        description:
          "Legacy modernisation starts with knowing what the old system really does. We map it, find the seams and plan a migration that never stops trade.",
      },
      {
        icon: ClipboardList,
        title: "You need a number before you can get a budget",
        description:
          "Boards fund plans, not ideas. You leave with a delivery estimate, a team shape and the risks that move the number, written for decision makers.",
      },
    ],
  },
  figures: {
    tag: "By the numbers",
    heading: "Discovery in figures",
    text: "Measured across the discovery engagements the guild has run since 2019, from early-stage start-ups to regulated enterprises.",
    stats: [
      { value: "64", label: "Discoveries run since 2019" },
      { value: "3 wks", label: "Median length, kickoff to plan" },
      { value: "87%", label: "Went on to build with the guild" },
      { value: "±12%", label: "Median gap between estimate and final cost" },
    ],
  },
  process: {
    tag: "How it works",
    heading: "Four steps, a fixed calendar",
    text: "Every discovery follows the same shape, so you know what happens on which day and when you will need your people in the room.",
    steps: [
      {
        title: "Talk · within 48 hours",
        description:
          "A free call with a delivery lead. We check the fit, name the questions discovery must answer and send a one-page proposal with a fixed fee.",
      },
      {
        title: "Frame · week 1",
        description:
          "Stakeholder interviews, a review of your systems and data, and a workshop that agrees the problem, the users and what success looks like.",
      },
      {
        title: "Shape · weeks 2–3",
        description:
          "User journeys, a clickable prototype tested with real users, the architecture and the riskiest technical question answered with a spike.",
      },
      {
        title: "Plan · final week",
        description:
          "A release plan, a costed estimate, a team shape and a risk register, walked through with your decision makers in one session.",
      },
    ],
  },
  deliverables: {
    tag: "What you get",
    heading: "What you keep at the end",
    text: "Everything is yours, written so your own team or any other supplier can build from it. No lock-in, no slideware.",
    cards: [
      {
        icon: MapIcon,
        title: "Product scope and roadmap",
        description: "The first release and the two after it, with what is in, what is out and why.",
      },
      {
        icon: MonitorSmartphone,
        title: "Tested clickable prototype",
        description: "The key journeys as a prototype, with notes from five to eight user sessions.",
      },
      {
        icon: Layers,
        title: "Architecture and technical spike",
        description: "A target architecture, the build-or-buy calls and working code for the riskiest part.",
      },
      {
        icon: FileCheck2,
        title: "Costed delivery plan",
        description: "An estimate with ranges, the team you need, a calendar and a risk register.",
      },
      {
        icon: Users,
        title: "A team ready to start",
        description: "The craftsmen who ran discovery can start the build the week after, with no handover gap.",
      },
      {
        icon: ClipboardList,
        title: "Decision pack",
        description: "A short document and deck for your board or investors: problem, plan, cost, risk.",
      },
    ],
  },
  team: {
    tag: "The team",
    heading: "Senior people, from the first call",
    text: "Discovery is run by the same delivery leads, consultants and designers who would build your product. No sales team, no juniors learning on your budget.",
  },
  proof: {
    tag: "Testimonials",
    heading: "What clients say after discovery",
    text: "Quotes from product owners and executives who started with a guild discovery and went on to build.",
  },
  cases: {
    tag: "Case studies",
    heading: "Projects that started with discovery",
    text: "Each of these began as a two-to-four week discovery. Read the challenge, the approach and the results.",
  },
  options: {
    tag: "Engagements",
    heading: "Pick the depth you need",
    text: "Three fixed-fee formats. All of them end in a plan you can take to a board, and all of them are credited to the build if you build with us.",
    items: [
      {
        name: "Discovery sprint",
        duration: "2 weeks",
        description: "For a focused question: one product area, one migration path or one feature set.",
        includes: ["Stakeholder interviews", "Scope and first release", "Estimate with ranges"],
      },
      {
        name: "Full discovery",
        duration: "4 weeks",
        description: "For a new product or a full replacement. The format most clients choose.",
        includes: ["Everything in the sprint", "Tested clickable prototype", "Architecture and technical spike"],
      },
      {
        name: "Discovery and pilot",
        duration: "6–8 weeks",
        description: "For when a plan is not enough and you need something working in front of users.",
        includes: ["Everything in full discovery", "A pilot release in production", "Build team in place"],
      },
    ],
    note: "Not sure which one fits? The first call is free and takes 30 minutes.",
  },
  faq: {
    tag: "FAQ",
    heading: "Questions about discovery",
    text: "What clients ask before they book. If yours is not here, ask it on the first call.",
    items: [
      {
        question: "How much does a discovery cost?",
        answer:
          "Each format has a fixed fee agreed before we start, based on the team and the weeks it needs. If you go on to build with the guild, the whole fee is credited to the first build phase.",
      },
      {
        question: "How quickly can you start?",
        answer:
          "You speak to a delivery lead within 48 hours of getting in touch. Most discoveries start within two weeks of the proposal being signed.",
      },
      {
        question: "Who will work on it?",
        answer:
          "A delivery lead, a solution architect and a product designer from the guild, with specialists from other crafts (cloud, intelligence, native) when the problem needs them. You meet them before you sign.",
      },
      {
        question: "Do we have to build with you afterwards?",
        answer:
          "No. You own everything discovery produces, written so any team can build from it. Most clients do continue with us, and the fee credit makes that the cheaper path.",
      },
      {
        question: "How much of our time does it take?",
        answer:
          "About half a day a week from a product owner, plus one-hour interviews with the stakeholders and users we agree in week one.",
      },
      {
        question: "What if discovery shows the idea is not worth building?",
        answer:
          "Then it did its job early and cheaply. We say so plainly, and the plan explains why and what would need to change.",
      },
      {
        question: "Can you run discovery on an existing product or legacy system?",
        answer:
          "Yes. Around a third of our discoveries are for modernisation: mapping what the old system does, finding the seams and planning a migration that never stops the business.",
      },
    ],
  },
};

export { discovery };
export type { DiscoveryCard, DiscoveryContent, DiscoveryOption };
