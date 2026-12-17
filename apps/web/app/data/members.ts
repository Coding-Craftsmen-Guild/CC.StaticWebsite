import type { Member } from "./types";

// Demo data: fictional craftsmen.

const members: Member[] = [
  {
    slug: "alex-rivers",
    name: "Alex Rivers",
    role: "Principal Software Engineer",
    craft: "software",
    location: "Lisbon, Portugal",
    availability: "limited",
    bio: "Full-stack engineer devoted to clean code, scalable systems and mentoring the next generation of craftsmen.",
    about: [
      "Alex has spent fifteen years building software that outlives its first team. The work ranges from payment platforms to multitenant SaaS products, and the constant is an insistence on simple architecture and thorough tests.",
      "Inside the guild, Alex leads the software craft's code review circle and runs workshops on domain modelling and API design.",
    ],
    skills: ["TypeScript", "Node.js", "React", "PostgreSQL", "Domain-driven design", "API design", "Event sourcing"],
    stats: [
      { label: "Years of practice", value: "15" },
      { label: "Guild works", value: "3" },
      { label: "Insights", value: "1" },
      { label: "Apprentices", value: "6" },
    ],
    experience: [
      { role: "Principal Engineer", organization: "Coding Craftsman Guild", period: "2021 – now", summary: "Architecture and code review lead for guild software engagements." },
      { role: "Staff Engineer", organization: "Northwind Payments", period: "2016 – 2021", summary: "Led the rebuild of the settlement platform on an event-sourced core." },
      { role: "Senior Engineer", organization: "Brightline Labs", period: "2011 – 2016" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com" },
    ],
    collaborators: ["jamie-fox", "morgan-lee", "samira-patel"],
    activity: [
      { date: "2026-11-28", text: "Published “The case for boring architecture”.", href: "/insights/the-case-for-boring-architecture" },
      { date: "2026-10-02", text: "Joined the Multitenant SaaS Platform as lead engineer.", href: "/works/multitenant-saas-platform" },
      { date: "2026-08-15", text: "Ran the guild workshop on domain modelling." },
    ],
    testimonials: [
      { text: "Alex left us with a codebase our own team could extend from week one. That is rare.", name: "Ines Duarte", title: "CTO, Tessellate" },
    ],
    profile: {
      background: { kind: "preset", preset: "foil-grain" },
      tabs: [
        {
          kind: "overview",
          template: "sidebar-main",
          aside: [{ type: "open-to-engagements", text: "Open to architecture reviews and lead-engineer roles from Q2 2027." }, { type: "skills" }, { type: "links" }],
          main: [{ type: "about" }, { type: "featured-work", work: "multitenant-saas-platform" }, { type: "testimonials" }, { type: "collaborators" }],
        },
        { kind: "works", template: "single", aside: [], main: [{ type: "works-grid" }] },
        { kind: "insights", template: "single", aside: [], main: [{ type: "insights-list" }] },
        { kind: "experience", template: "sidebar-main", aside: [{ type: "skills" }], main: [{ type: "experience" }] },
      ],
    },
  },
  {
    slug: "morgan-lee",
    name: "Morgan Lee",
    role: "Cloud Architect",
    craft: "cloud",
    location: "Toronto, Canada",
    availability: "available",
    bio: "Cloud architect specialising in resilient, secure infrastructure and the teams that run it.",
    about: [
      "Morgan designs cloud platforms for organisations that cannot afford downtime: retail, health and finance. Migrations are a speciality, and so is leaving the team that inherits the platform confident to run it.",
      "Morgan's architecture reviews are known for one question asked early: what happens on the worst day?",
    ],
    skills: ["AWS", "Azure", "Kubernetes", "Terraform", "Observability", "Cost optimisation", "Security architecture"],
    stats: [
      { label: "Years of practice", value: "12" },
      { label: "Guild works", value: "3" },
      { label: "Migrations led", value: "20+" },
      { label: "Insights", value: "1" },
    ],
    experience: [
      { role: "Cloud Architect", organization: "Coding Craftsman Guild", period: "2020 – now", summary: "Platform design and migration lead." },
      { role: "Lead Infrastructure Engineer", organization: "Harbor Health", period: "2015 – 2020", summary: "Moved a regulated health platform to the cloud without a minute of planned downtime." },
      { role: "Systems Engineer", organization: "Aster Retail", period: "2012 – 2015" },
    ],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com" },
      { label: "Talks", href: "https://www.youtube.com" },
    ],
    collaborators: ["taylor-kim", "alex-rivers", "priya-raman"],
    activity: [
      { date: "2026-11-10", text: "Published “Cloud costs are a design problem”.", href: "/insights/cloud-costs-are-a-design-problem" },
      { date: "2026-09-21", text: "Completed the Clinical Data Platform infrastructure.", href: "/works/clinical-data-platform" },
    ],
    testimonials: [
      { text: "Morgan's migration plan was the first one our board actually understood. It also worked.", name: "Daniel Price", title: "VP Engineering, Aster Retail" },
    ],
    profile: {
      background: { kind: "preset", preset: "blueprint" },
      tabs: [
        {
          kind: "overview",
          template: "sidebar-main",
          aside: [{ type: "stats" }, { type: "skills" }, { type: "collaborators" }],
          main: [{ type: "about" }, { type: "quote", text: "Design for the worst day. The good days take care of themselves." }, { type: "works-grid", limit: 2 }],
        },
        { kind: "works", template: "single", aside: [], main: [{ type: "works-grid" }] },
        { kind: "experience", template: "single", aside: [], main: [{ type: "experience" }, { type: "testimonials" }] },
        { kind: "insights", label: "Writing", template: "single", aside: [], main: [{ type: "insights-list" }] },
      ],
    },
  },
  {
    slug: "jamie-fox",
    name: "Jamie Fox",
    role: "Senior Software Engineer",
    craft: "software",
    location: "Berlin, Germany",
    availability: "available",
    bio: "Polyglot developer and agile mentor focused on developer experience and team growth.",
    about: [
      "Jamie builds modular codebases and the tooling around them, and bridges technical and business needs on every team they join.",
      "An active open-source contributor, Jamie maintains two widely used developer tools.",
    ],
    skills: ["Go", "TypeScript", "Python", "Developer tooling", "Agile coaching", "Open source"],
    stats: [
      { label: "Years of practice", value: "10" },
      { label: "Guild works", value: "3" },
      { label: "Open-source projects", value: "2" },
    ],
    experience: [
      { role: "Senior Engineer", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Engineering Lead", organization: "Quayside", period: "2018 – 2022", summary: "Grew the platform team from three to fourteen engineers." },
      { role: "Software Engineer", organization: "Fernwood", period: "2015 – 2018" },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["alex-rivers", "chris-novak", "priya-raman"],
    activity: [
      { date: "2026-10-30", text: "Shipped the tenant provisioning service.", href: "/works/multitenant-saas-platform" },
    ],
    testimonials: [],
  },
  {
    slug: "taylor-kim",
    name: "Taylor Kim",
    role: "DevOps Engineer",
    craft: "cloud",
    location: "Seoul, South Korea",
    availability: "booked",
    bio: "DevOps and automation expert who builds self-healing infrastructure and fast delivery pipelines.",
    about: [
      "Taylor champions CI/CD and cloud-native delivery. Pipelines Taylor builds tend to get faster every month, because measuring them is part of the design.",
      "Taylor leads the guild's internal platform working group.",
    ],
    skills: ["GitHub Actions", "Argo CD", "Kubernetes", "Terraform", "Go", "SRE practices"],
    stats: [
      { label: "Years of practice", value: "9" },
      { label: "Guild works", value: "2" },
      { label: "Insights", value: "1" },
    ],
    experience: [
      { role: "DevOps Engineer", organization: "Coding Craftsman Guild", period: "2021 – now" },
      { role: "Site Reliability Engineer", organization: "Lumen Games", period: "2017 – 2021" },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["morgan-lee", "alex-rivers"],
    activity: [
      { date: "2026-10-18", text: "Published “Pipelines that heal themselves”.", href: "/insights/pipelines-that-heal-themselves" },
      { date: "2026-07-04", text: "Completed the zero-downtime migration.", href: "/works/zero-downtime-cloud-migration" },
    ],
    testimonials: [],
  },
  {
    slug: "samira-patel",
    name: "Samira Patel",
    role: "Experience Designer",
    craft: "experience",
    location: "London, United Kingdom",
    availability: "limited",
    bio: "Product designer who blends creativity and usability, with a focus on accessibility and design systems.",
    about: [
      "Samira crafts interfaces and the design systems behind them. Every system Samira designs ships as code, with documentation the engineers actually read.",
      "Accessibility is not a final check in Samira's process; it is the first constraint.",
    ],
    skills: ["Product design", "Design systems", "Accessibility", "Figma", "Prototyping", "Brand identity"],
    stats: [
      { label: "Years of practice", value: "11" },
      { label: "Guild works", value: "4" },
      { label: "Design systems shipped", value: "7" },
    ],
    experience: [
      { role: "Experience Designer", organization: "Coding Craftsman Guild", period: "2020 – now" },
      { role: "Design Systems Lead", organization: "Komarov Bank", period: "2016 – 2020", summary: "Built the bank's first shared design system across web and mobile." },
      { role: "Product Designer", organization: "Studio Quire", period: "2013 – 2016" },
    ],
    links: [
      { label: "Dribbble", href: "https://dribbble.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com" },
    ],
    collaborators: ["alex-rivers", "lena-zhou"],
    activity: [
      { date: "2026-11-05", text: "Published “Design systems ship as code”.", href: "/insights/design-systems-ship-as-code" },
      { date: "2026-06-12", text: "Delivered the Komarov experience redesign.", href: "/works/komarov-experience-redesign" },
    ],
    testimonials: [
      { text: "Samira gave our product a voice. Customers noticed within a week.", name: "Mila Novak", title: "Head of Product, Komarov" },
    ],
    profile: {
      background: { kind: "preset", preset: "emblem-pattern" },
      tabs: [
        {
          kind: "overview",
          label: "Studio",
          template: "single",
          aside: [],
          main: [
            { type: "quote", text: "Accessibility is the first constraint, not the last check." },
            { type: "about" },
            { type: "media", image: "/imagery/watchmaking.webp", caption: "Detail work: the part of design nobody sees and everyone feels." },
            { type: "featured-work", work: "komarov-experience-redesign" },
            { type: "skills" },
          ],
        },
        { kind: "works", label: "Selected work", template: "single", aside: [], main: [{ type: "works-grid" }] },
        { kind: "insights", label: "Notes", template: "single", aside: [], main: [{ type: "insights-list" }] },
        { kind: "activity", template: "sidebar-main", aside: [{ type: "links" }], main: [{ type: "activity" }] },
      ],
    },
  },
  {
    slug: "chris-novak",
    name: "Chris Novak",
    role: "Delivery Lead",
    craft: "delivery",
    location: "Prague, Czechia",
    availability: "available",
    bio: "Delivery lead who brings projects from concept to launch with precision and calm.",
    about: [
      "Chris streamlines processes, coordinates teams and keeps every stakeholder informed. Most guild clients meet Chris first.",
      "Chris believes a good plan fits on one page and a good status report fits in three lines.",
    ],
    skills: ["Delivery management", "Product strategy", "Agile", "Stakeholder management", "Risk management"],
    stats: [
      { label: "Years of practice", value: "13" },
      { label: "Projects delivered", value: "40+" },
      { label: "Guild works", value: "2" },
    ],
    experience: [
      { role: "Delivery Lead", organization: "Coding Craftsman Guild", period: "2019 – now" },
      { role: "Programme Manager", organization: "Vltava Digital", period: "2014 – 2019" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["jamie-fox", "lena-zhou", "daniel-okafor"],
    activity: [
      { date: "2026-09-30", text: "Published “The first ninety days of delivery”.", href: "/insights/the-first-ninety-days-of-delivery" },
    ],
    testimonials: [
      { text: "Three months from idea to paying customers. Chris never once surprised us with bad news.", name: "Arjun Mehta", title: "Founder, Parcelwise" },
    ],
  },
  {
    slug: "lena-zhou",
    name: "Lena Zhou",
    role: "Native Developer",
    craft: "native",
    location: "Singapore",
    availability: "available",
    bio: "Mobile and desktop specialist who builds fast, reliable native experiences for every platform.",
    about: [
      "Lena builds native applications that feel at home on their platform. Performance budgets are set on day one and checked on every build.",
      "Lena also mentors the guild's native apprentices.",
    ],
    skills: ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose", "Performance profiling", "Offline-first design"],
    stats: [
      { label: "Years of practice", value: "8" },
      { label: "Apps shipped", value: "14" },
      { label: "Guild works", value: "2" },
    ],
    experience: [
      { role: "Native Developer", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "iOS Lead", organization: "Marlow Mobility", period: "2018 – 2022" },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["samira-patel", "chris-novak"],
    activity: [
      { date: "2026-10-08", text: "Published “Native performance budgets”.", href: "/insights/native-performance-budgets" },
      { date: "2026-08-01", text: "Shipped the field service app.", href: "/works/field-service-mobile-app" },
    ],
    testimonials: [],
    profile: {
      background: { kind: "image", src: "/imagery/violin.webp" },
      tabs: [
        { kind: "works", label: "Apps", template: "single", aside: [], main: [{ type: "works-grid" }] },
        {
          kind: "overview",
          label: "About",
          template: "sidebar-main",
          aside: [{ type: "stats" }, { type: "links" }],
          main: [{ type: "about" }, { type: "skills" }, { type: "experience" }],
        },
        { kind: "insights", template: "single", aside: [], main: [{ type: "insights-list" }] },
      ],
    },
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    role: "Machine Learning Engineer",
    craft: "intelligence",
    location: "Bengaluru, India",
    availability: "limited",
    bio: "Machine learning engineer who takes models from notebook to production and keeps them honest there.",
    about: [
      "Priya builds data pipelines and machine learning systems for logistics and health. Each model ships with monitoring, a rollback plan and an explanation a business owner can follow.",
    ],
    skills: ["Python", "PyTorch", "MLOps", "Data engineering", "Forecasting", "LLM integration"],
    stats: [
      { label: "Years of practice", value: "9" },
      { label: "Models in production", value: "30+" },
      { label: "Guild works", value: "2" },
    ],
    experience: [
      { role: "ML Engineer", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Data Scientist", organization: "Freightline", period: "2017 – 2022" },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["morgan-lee", "jamie-fox"],
    activity: [
      { date: "2026-11-18", text: "Published “Shipping ML models people trust”.", href: "/insights/shipping-ml-models-people-trust" },
    ],
    testimonials: [],
  },
  {
    slug: "daniel-okafor",
    name: "Daniel Okafor",
    role: "Principal Consultant",
    craft: "digital-consultancy",
    location: "Amsterdam, Netherlands",
    availability: "available",
    bio: "Technology consultant who helps leadership decide what to build, what to buy and what to leave alone.",
    about: [
      "Daniel runs architecture reviews, technical due diligence and transformation roadmaps. The recommendations are short, specific and costed.",
      "When a roadmap needs building, Daniel brings in the guild craftsmen who can build it.",
    ],
    skills: ["Technology strategy", "Architecture review", "Due diligence", "Roadmapping", "Vendor selection"],
    stats: [
      { label: "Years of practice", value: "17" },
      { label: "Assessments", value: "60+" },
      { label: "Guild works", value: "1" },
    ],
    experience: [
      { role: "Principal Consultant", organization: "Coding Craftsman Guild", period: "2023 – now" },
      { role: "Director of Architecture", organization: "Meridian Insurance", period: "2015 – 2023" },
      { role: "Solutions Architect", organization: "Oakgate Consulting", period: "2009 – 2015" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["chris-novak", "morgan-lee"],
    activity: [
      { date: "2026-12-01", text: "Published “Before you rewrite”.", href: "/insights/before-you-rewrite" },
    ],
    testimonials: [
      { text: "Daniel's review saved us a rewrite we did not need and pointed at the two systems we did.", name: "Hanna Berg", title: "CIO, Meridian Insurance" },
    ],
  },
];

export { members };
