/**
 * Copy for the rows that follow the main content on the listing, guild, home and contact pages.
 * The figures, clouds and logos in those rows are computed in `queries.ts`; only the words live here.
 */

interface SectionCopy {
  tag: string;
  heading: string;
  text: string;
}

interface Step {
  title: string;
  description: string;
}

interface Question {
  question: string;
  answer: string;
}

/** Screen-reader words for the industries cloud, where weight counts projects rather than use. */
const industryWeightLabels = {
  1: "some projects",
  2: "many projects",
  3: "most projects",
} as const;

const engagementSteps: Step[] = [
  {
    title: "First call",
    description:
      "A senior craftsman, not a salesperson, listens to the problem and says honestly whether the guild is the right fit. Usually within two working days.",
  },
  {
    title: "Discovery",
    description:
      "Two to four weeks to turn the idea into a scoped, costed and tested plan: user journeys, architecture, risks and a first release.",
  },
  {
    title: "Build in increments",
    description:
      "A small senior team ships working software every two weeks, with a demo you can click and a cost you can see.",
  },
  {
    title: "Hand over or stay",
    description:
      "Your team owns the code, the infrastructure and the documentation. Keep the guild on for support, or take it from there.",
  },
];

const pageSections = {
  home: {
    figures: {
      tag: "The guild in numbers",
      heading: "Proof, not promises",
      text: "Senior software engineers, cloud architects, data scientists, mobile developers and product designers, counted across every published engagement.",
    },
    clients: "Clients who trust the guild",
    insights: {
      tag: "From the journal",
      heading: "Latest insights",
      text: "Field notes on software architecture, cloud cost, machine learning in production, mobile performance and product delivery, written by the craftsmen who did the work.",
    },
  },
  crafts: {
    figures: {
      tag: "By the numbers",
      heading: "Seven crafts, one standard",
      text: "Every craft is led by practitioners with a decade or more in the discipline. These figures count the whole guild, across custom software, cloud, AI, mobile, design, delivery and consultancy.",
    },
    toolbox: {
      tag: "Technologies and industries",
      heading: "The guild's toolbox",
      text: "The core technologies our members use every week, from TypeScript, .NET and Kubernetes to PyTorch and Swift, and the industries where they have shipped them: banking, insurance, logistics, healthcare, energy and the public sector.",
    },
    combine: {
      tag: "How crafts combine",
      heading: "One problem, the right crafts",
      text: "Few problems belong to one discipline. A guild engagement starts with the craft closest to the problem and brings in the others as the work needs them, without a hand-off between vendors.",
      steps: [
        {
          title: "Start with the problem",
          description:
            "Tell us what is broken or missing. We pick the lead craft: often delivery for a new product, cloud for a platform, intelligence for data.",
        },
        {
          title: "Shape the team",
          description:
            "The lead craftsman adds the other crafts the plan needs, for example a designer for the journeys and a cloud architect for the platform.",
        },
        {
          title: "Work as one team",
          description:
            "One backlog, one demo, one budget. Every craftsman reviews the others' work, so the seams between disciplines are covered.",
        },
        {
          title: "Scale up or down",
          description:
            "Crafts join and leave as the work changes. You pay for the expertise in use, not for a fixed bench.",
        },
      ] satisfies Step[],
    },
    testimonials: {
      tag: "Client testimonials",
      heading: "What clients say about the crafts",
      text: "Quotes from the clients behind our case studies, each tagged with the crafts that did the work.",
    },
    credentials: {
      tag: "Certifications and clients",
      heading: "Credentials you can check",
      text: "Vendor certifications held by guild members, the platforms we partner with, and the organisations whose work we have published.",
    },
    faq: {
      tag: "Questions",
      heading: "Choosing a craft",
      text: "What clients ask before the first call.",
      items: [
        {
          question: "I am not sure which craft I need. Where do I start?",
          answer:
            "Book a consultation and describe the problem. A senior craftsman will suggest the lead craft, and if the answer is a discovery phase, say so.",
        },
        {
          question: "Can I hire one craftsman rather than a team?",
          answer:
            "Yes. Many engagements start with one senior specialist, for an architecture review, a cloud cost audit or a design sprint, and grow only if the work needs it.",
        },
        {
          question: "Do you work alongside our in-house team?",
          answer:
            "Most of the time. Guild members pair with your engineers and designers, review their work and leave the practices behind when they go.",
        },
        {
          question: "Which industries do you know best?",
          answer:
            "Banking, insurance, logistics, energy, healthcare and the public sector make up most of the published work. The industries cloud above shows the full spread.",
        },
      ] satisfies Question[],
    },
  },
  works: {
    results: {
      tag: "Results",
      heading: "What the work adds up to",
      text: "Published case studies only. Many engagements stay confidential, so the real numbers are higher.",
    },
    clients: {
      tag: "Clients",
      heading: "Who we have built for",
      text: "From fintech start-ups to national rail operators, the organisations behind the case studies below.",
    },
    industries: {
      tag: "Industries",
      heading: "The industries we know",
      text: "Every sector a published case study comes from, sized by how many works it holds. Pick one to see its projects.",
    },
    testimonials: {
      tag: "Client testimonials",
      heading: "In the clients' words",
      text: "Each quote comes from a published engagement and is tagged with the crafts involved.",
    },
    process: {
      tag: "How engagements run",
      heading: "From first call to handover",
      text: "Every case study above followed the same four steps. Most began with a fixed-fee discovery.",
      steps: engagementSteps,
      cta: {
        text: "Not sure what to build yet? Discovery turns an idea into a costed plan in two to four weeks.",
        label: "How discovery works",
        href: "/discovery",
      },
    },
  },
  insights: {
    figures: {
      tag: "By the numbers",
      heading: "Written by practitioners",
      text: "No ghost writers and no content marketing. Every article is written by the craftsman who did the work, about the work.",
    },
    topics: "Articles per craft",
    authors: {
      tag: "Authors",
      heading: "Who writes the journal",
      text: "Senior engineers, architects, data scientists and designers from across the guild. Open a profile to read everything they have written.",
    },
  },
  members: {
    figures: {
      tag: "The guild in numbers",
      heading: "Senior, every one of them",
      text: "Membership is by invitation and peer review. There are no juniors on client work, and every member keeps practising the craft they are known for.",
    },
    crafts: "Combined years per craft",
    tenure: {
      tag: "Experience and certifications",
      heading: "Years in the craft",
      text: "The longest-serving members of the guild, and the certifications they hold between them.",
    },
    teams: {
      tag: "How teams form",
      heading: "The right people, not the available ones",
      text: "The guild has no bench to fill. Teams are put together around the problem, from the members whose experience fits it.",
      steps: [
        {
          title: "Read the brief",
          description:
            "The lead craftsman reads the problem and names the crafts and seniority it needs.",
        },
        {
          title: "Match the experience",
          description:
            "Members are chosen for the industries and technologies they have already shipped in, as their profiles show.",
        },
        {
          title: "Meet before you commit",
          description: "You talk to every proposed member before the work starts. Anyone can be swapped.",
        },
        {
          title: "Peer review throughout",
          description:
            "Every change is reviewed by a second craftsman, so the standard holds whoever is on the team.",
        },
      ] satisfies Step[],
    },
    testimonials: {
      tag: "Client testimonials",
      heading: "What clients say about our members",
      text: "Quotes about the people behind the profiles, tagged with their craft.",
    },
  },
  guild: {
    figures: {
      tag: "The guild today",
      heading: "An old idea, measured today",
      text: "The guilds kept their standards by keeping their members few and senior. These are the guild's numbers today.",
    },
    credentials: {
      tag: "Credentials",
      heading: "Recognised by the platforms we build on",
      text: "Certifications and partnerships held by guild members, and the industries where the guild has shipped work.",
    },
  },
  philosophy: {
    standards: {
      tag: "Standards",
      heading: "The philosophy, measured",
      text: "A philosophy only counts if it shows in the work. These are the standards guild members hold themselves to, measured across the crafts.",
    },
    testimonials: {
      tag: "Client testimonials",
      heading: "What clients notice",
      text: "Clients rarely mention the philosophy. They mention what it produces.",
    },
    faq: {
      tag: "Questions",
      heading: "What the philosophy means in practice",
      text: "How the guild's principles change the way an engagement runs.",
      items: [
        {
          question: "Why only senior craftsmen?",
          answer:
            "Seniority is the cheapest way to avoid expensive mistakes. A senior engineer writes less code, deletes more, and knows which problems not to solve.",
        },
        {
          question: "What does peer review mean for my project?",
          answer:
            "Every change, design and plan is reviewed by a second member before it ships. You get two craftsmen's judgement for the price of one.",
        },
        {
          question: "Do you say no to work?",
          answer:
            "Yes, when the guild is not the right fit or when the plan will not work. We would rather lose a project than deliver a poor one.",
        },
        {
          question: "Who owns the code?",
          answer:
            "You do, from the first commit. Source, infrastructure, documentation and accounts are yours throughout.",
        },
      ] satisfies Question[],
    },
  },
  howItWorks: {
    steps: {
      tag: "The engagement",
      heading: "Four steps, every time",
      text: "Whatever the craft, an engagement follows the same shape, so you always know what happens next and what it will cost.",
      steps: engagementSteps,
      cta: {
        text: "Most engagements begin with discovery: a fixed-fee, two-to-four-week plan you keep.",
        label: "How discovery works",
        href: "/discovery",
      },
    },
    faq: {
      tag: "Questions",
      heading: "Working with the guild",
      text: "The practical questions about contracts, teams and pricing.",
      items: [
        {
          question: "How quickly can a team start?",
          answer:
            "The first call is usually within two working days, and a discovery can start within two weeks. Build teams start once the plan is agreed.",
        },
        {
          question: "How do you price the work?",
          answer:
            "Discovery is a fixed fee. Build phases are priced per two-week increment, so you can stop, slow down or speed up at each demo.",
        },
        {
          question: "Do you work remotely?",
          answer:
            "Members work across Europe and remotely by default. They travel for kickoffs, workshops and whenever being in the room makes the work better.",
        },
        {
          question: "What happens when the engagement ends?",
          answer:
            "A planned handover: documentation, recorded walkthroughs and pairing with your team. Support afterwards is optional.",
        },
      ] satisfies Question[],
    },
  },
  contact: {
    next: {
      tag: "What happens next",
      heading: "After you send the form",
      text: "No sales funnel and no account manager. The message goes to a senior craftsman, who replies personally.",
      steps: [
        {
          title: "Within one working day",
          description: "A craftsman from the right discipline reads your message and replies with a few questions or a time to talk.",
        },
        {
          title: "A 45-minute call",
          description:
            "You describe the problem; we say honestly whether the guild can help, and how. No charge and no obligation.",
        },
        {
          title: "A written proposal",
          description:
            "Within a week: the approach, the people, the timeline and a fixed price for the first phase, usually a discovery.",
        },
      ] satisfies Step[],
    },
    proof: {
      tag: "Client testimonials",
      heading: "Clients who wrote to us first",
      text: "Every one of these engagements started with a message like yours.",
    },
    faq: {
      tag: "Questions",
      heading: "Before you write",
      text: "Answers to what people ask most before getting in touch.",
      items: [
        {
          question: "What should I put in the message?",
          answer:
            "The problem in your own words, the deadline if there is one, and what you have tried. A specification is not needed.",
        },
        {
          question: "Will you sign an NDA?",
          answer: "Yes, before the first call if you prefer. Send it with your message.",
        },
        {
          question: "Is the first call really free?",
          answer:
            "Yes. Paid work starts only once you have accepted a written proposal with a fixed price for the first phase.",
        },
        {
          question: "I want to join the guild, not hire it.",
          answer:
            "Choose Partnership in the form and tell us about your craft. Membership is by invitation and peer review.",
        },
      ] satisfies Question[],
    },
  },
};

export { industryWeightLabels, pageSections };
export type { Question, SectionCopy, Step };
