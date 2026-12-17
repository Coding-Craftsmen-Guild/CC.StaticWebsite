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

  /* ── Software ─────────────────────────────────────────────── */
  {
    slug: "sofia-marchetti",
    name: "Sofia Marchetti",
    role: "Staff Software Engineer",
    craft: "software",
    location: "Milan, Italy",
    availability: "booked",
    bio: "Backend engineer who designs APIs that partners enjoy integrating with and teams enjoy maintaining.",
    about: [
      "Sofia has spent twelve years on the server side of banking and marketplace products. Her speciality is API design: versioning, contracts and the developer experience that decides whether an API gets adopted.",
      "Inside the guild, Sofia reviews every public API before it ships and keeps the guild's API style guide current.",
    ],
    skills: ["Kotlin", "Java", "API design", "OpenAPI", "PostgreSQL", "Event-driven architecture"],
    stats: [
      { label: "Years of practice", value: "12" },
      { label: "Public APIs shipped", value: "9" },
      { label: "Partner integrations", value: "150+" },
    ],
    experience: [
      { role: "Staff Engineer", organization: "Coding Craftsman Guild", period: "2022 – now", summary: "API design lead for fintech and marketplace engagements." },
      { role: "Lead Backend Engineer", organization: "Vantor Bank", period: "2017 – 2022", summary: "Designed the bank's first partner API programme." },
      { role: "Software Engineer", organization: "Mercato Uno", period: "2014 – 2017" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com" },
    ],
    collaborators: ["alex-rivers", "tomasz-wojcik", "nadia-haddad"],
    activity: [
      { date: "2026-08-20", text: "Published “API design is product design”.", href: "/insights/api-design-is-product-design" },
      { date: "2025-12-12", text: "Launched the Open Banking API Platform.", href: "/works/open-banking-api-platform" },
    ],
    testimonials: [
      { text: "Our partners integrated in days, not months. Sofia's API contracts did half of our sales work.", name: "Marta Kowalczyk", title: "Head of Partnerships, Vantor Bank" },
    ],
  },
  {
    slug: "tomasz-wojcik",
    name: "Tomasz Wójcik",
    role: "Senior Software Engineer",
    craft: "software",
    location: "Kraków, Poland",
    availability: "available",
    bio: "Pragmatic .NET engineer who writes tests first and refactors legacy code without breaking the business.",
    about: [
      "Tomasz specialises in legacy modernisation: taking a large, untested codebase and making it safe to change. He starts with characterisation tests, then moves in small, reversible steps.",
      "He runs the guild's refactoring kata evenings and pairs with apprentices on their first production changes.",
    ],
    skills: ["C#", ".NET", "Test-driven development", "Refactoring", "Azure", "Clean architecture", "SQL Server"],
    stats: [
      { label: "Years of practice", value: "11" },
      { label: "Legacy systems modernised", value: "8" },
      { label: "Apprentices", value: "4" },
    ],
    experience: [
      { role: "Senior Engineer", organization: "Coding Craftsman Guild", period: "2023 – now" },
      { role: "Tech Lead", organization: "Wisła Insurance Group", period: "2018 – 2023", summary: "Led the strangler-fig migration of the policy administration system." },
      { role: "Software Engineer", organization: "Krakow Systems", period: "2014 – 2018" },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["sofia-marchetti", "jamie-fox", "jonas-becker"],
    activity: [
      { date: "2025-11-12", text: "Published “Tests that document the system”.", href: "/insights/tests-that-document-the-system" },
      { date: "2026-09-04", text: "Hosted the guild refactoring kata in Kraków." },
    ],
    testimonials: [
      { text: "Tomasz turned the code everyone was afraid of into the code everyone wants to work on.", name: "Piotr Zieliński", title: "Engineering Director, Wisła Insurance Group" },
    ],
  },
  {
    slug: "amara-nwosu",
    name: "Amara Nwosu",
    role: "Software Architect",
    craft: "software",
    location: "Lagos, Nigeria (remote)",
    availability: "limited",
    bio: "Software architect who designs event-driven systems that stay understandable as they grow.",
    about: [
      "Amara designs distributed systems for payments, insurance and logistics. Her software architecture work is known for clear boundaries, written decisions and a bias towards fewer moving parts.",
      "She also leads technical assessments for the guild's due diligence work, reading codebases the way an auditor reads accounts.",
    ],
    skills: ["Software architecture", "Event-driven architecture", "Rust", "Kafka", "Domain-driven design", "Architecture decision records"],
    stats: [
      { label: "Years of practice", value: "14" },
      { label: "Architectures designed", value: "25+" },
      { label: "Codebases assessed", value: "30" },
    ],
    experience: [
      { role: "Software Architect", organization: "Coding Craftsman Guild", period: "2021 – now", summary: "Architecture lead for distributed systems engagements." },
      { role: "Principal Engineer", organization: "Kora Payments", period: "2016 – 2021", summary: "Designed the event backbone behind cross-border payouts in six markets." },
      { role: "Software Engineer", organization: "Interswitch Labs", period: "2012 – 2016" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "Talks", href: "https://www.youtube.com" },
    ],
    collaborators: ["alex-rivers", "henrik-jensen", "hannah-weber"],
    activity: [
      { date: "2026-10-14", text: "Joined the Claims Triage Assistant as architect.", href: "/works/claims-triage-assistant" },
      { date: "2025-12-03", text: "Published “Event-driven architecture without the chaos”.", href: "/insights/event-driven-architecture-without-the-chaos" },
      { date: "2025-07-22", text: "Completed the Series B technology assessment.", href: "/works/series-b-technology-due-diligence" },
    ],
    testimonials: [
      { text: "Amara's architecture decision records are still the first thing our new engineers read.", name: "Tunde Adeyemi", title: "CTO, Kora Payments" },
    ],
  },

  /* ── Cloud ────────────────────────────────────────────────── */
  {
    slug: "erik-lindqvist",
    name: "Erik Lindqvist",
    role: "Platform Engineer",
    craft: "cloud",
    location: "Stockholm, Sweden",
    availability: "available",
    bio: "Platform engineer who builds internal developer platforms that product teams choose to use.",
    about: [
      "Erik treats the platform as a product and developers as its customers. His platform engineering work starts with interviews, not tools, and ends with paved roads that make the right way the easy way.",
      "He maintains the guild's reference platform templates for Kubernetes, Terraform and Backstage.",
    ],
    skills: ["Platform engineering", "Kubernetes", "Backstage", "Terraform", "GitOps", "Developer experience"],
    stats: [
      { label: "Years of practice", value: "10" },
      { label: "Platforms built", value: "6" },
      { label: "Teams onboarded", value: "80+" },
    ],
    experience: [
      { role: "Platform Engineer", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Platform Team Lead", organization: "Nordhavn Energy", period: "2018 – 2022", summary: "Built the self-service platform used by forty product teams." },
      { role: "Infrastructure Engineer", organization: "Skärgård Media", period: "2015 – 2018" },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["taylor-kim", "morgan-lee", "lucas-ferreira"],
    activity: [
      { date: "2026-11-20", text: "Released the guild's Backstage template pack." },
      { date: "2026-07-15", text: "Published “Platform engineering: build paved roads, not gates”.", href: "/insights/platform-engineering-paved-roads" },
      { date: "2026-05-30", text: "Launched the Internal Developer Platform.", href: "/works/internal-developer-platform" },
    ],
    testimonials: [
      { text: "Erik's platform cut our time to first deploy from weeks to an afternoon. Teams asked to be onboarded.", name: "Karin Åberg", title: "CTO, Nordhavn Energy" },
    ],
  },
  {
    slug: "nadia-haddad",
    name: "Nadia Haddad",
    role: "Cloud Security Engineer",
    craft: "cloud",
    location: "Marseille, France",
    availability: "limited",
    bio: "Cloud security engineer who builds compliance into the pipeline so audits stop being events.",
    about: [
      "Nadia secures cloud platforms for banks, insurers and health providers. She favours policy as code, least-privilege identity and automated evidence over spreadsheets and annual checklists.",
      "Nadia leads the guild's security review circle and threat-models every engagement that handles personal data.",
    ],
    skills: ["Cloud security", "AWS", "Identity and access management", "Policy as code", "Threat modelling", "ISO 27001", "DORA compliance"],
    stats: [
      { label: "Years of practice", value: "11" },
      { label: "Audits passed", value: "18" },
      { label: "Critical findings", value: "0" },
    ],
    experience: [
      { role: "Cloud Security Engineer", organization: "Coding Craftsman Guild", period: "2021 – now" },
      { role: "Security Architect", organization: "Banque Calanque", period: "2016 – 2021", summary: "Designed the bank's cloud landing zone and controls framework." },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["morgan-lee", "sofia-marchetti", "leila-moradi"],
    activity: [
      { date: "2026-10-27", text: "Ran a threat-modelling workshop for the software craft." },
      { date: "2025-06-03", text: "Published “Cloud security starts in the pipeline”.", href: "/insights/cloud-security-starts-in-the-pipeline" },
    ],
    testimonials: [
      { text: "Our regulator asked for evidence and we sent a link. Nadia made compliance boring, in the best way.", name: "Laurent Mercier", title: "CISO, Vantor Bank" },
    ],
  },
  {
    slug: "lucas-ferreira",
    name: "Lucas Ferreira",
    role: "Site Reliability Engineer",
    craft: "cloud",
    location: "São Paulo, Brazil (remote)",
    availability: "booked",
    bio: "SRE who sets service level objectives that matter and keeps on-call rotations humane.",
    about: [
      "Lucas helps teams run production with confidence: SLOs agreed with the business, observability that answers real questions, and incident reviews without blame.",
      "He has carried a pager for a decade and believes the best on-call shift is the one where nothing happens.",
    ],
    skills: ["Site reliability engineering", "Observability", "OpenTelemetry", "Prometheus", "Google Cloud", "Incident management"],
    stats: [
      { label: "Years of practice", value: "10" },
      { label: "Services under SLO", value: "200+" },
      { label: "Pages cut", value: "70%" },
    ],
    experience: [
      { role: "Site Reliability Engineer", organization: "Coding Craftsman Guild", period: "2023 – now" },
      { role: "Staff SRE", organization: "Pagaê", period: "2018 – 2023", summary: "Introduced SLOs across a payments platform serving forty million users." },
      { role: "Systems Administrator", organization: "Rio Hosting", period: "2014 – 2018" },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["taylor-kim", "erik-lindqvist", "oliver-bennett"],
    activity: [
      { date: "2026-08-08", text: "Set up SLOs for the Internal Developer Platform.", href: "/works/internal-developer-platform" },
      { date: "2026-03-18", text: "Spoke on blameless incident reviews at a guild open evening." },
    ],
    testimonials: [
      { text: "Lucas gave our engineers their weekends back without lowering a single reliability target.", name: "Beatriz Lima", title: "VP Infrastructure, Pagaê" },
    ],
  },

  /* ── Intelligence ─────────────────────────────────────────── */
  {
    slug: "hannah-weber",
    name: "Hannah Weber",
    role: "Applied AI Engineer",
    craft: "intelligence",
    location: "Munich, Germany",
    availability: "available",
    bio: "AI engineer who builds LLM features that are measured, grounded and safe to put in front of customers.",
    about: [
      "Hannah builds generative AI products for insurers, publishers and legal teams. Every LLM feature she ships comes with an evaluation suite, retrieval that cites its sources and a clear human-in-the-loop path.",
      "She leads the guild's AI evaluation working group and reviews every prompt that goes to production.",
    ],
    skills: ["LLM integration", "Retrieval-augmented generation", "Python", "Evaluation design", "Vector search", "AI safety"],
    stats: [
      { label: "Years of practice", value: "8" },
      { label: "LLM features shipped", value: "12" },
      { label: "Evaluation cases written", value: "4,000+" },
    ],
    experience: [
      { role: "Applied AI Engineer", organization: "Coding Craftsman Guild", period: "2023 – now", summary: "Lead for generative AI and retrieval engagements." },
      { role: "NLP Engineer", organization: "Lexwerk", period: "2019 – 2023", summary: "Built document search and summarisation for legal teams." },
      { role: "Data Scientist", organization: "Isar Analytics", period: "2017 – 2019" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com" },
    ],
    collaborators: ["priya-raman", "amara-nwosu", "clara-dubois"],
    activity: [
      { date: "2026-11-02", text: "Launched the Claims Triage Assistant.", href: "/works/claims-triage-assistant" },
      { date: "2026-09-12", text: "Published “RAG in production: lessons learned”.", href: "/insights/rag-in-production-lessons-learned" },
    ],
    testimonials: [
      { text: "Hannah showed us exactly how good the assistant was before we launched it. No surprises after.", name: "Hanna Berg", title: "CIO, Meridian Insurance" },
    ],
  },
  {
    slug: "mateo-alvarez",
    name: "Mateo Álvarez",
    role: "MLOps Engineer",
    craft: "intelligence",
    location: "Madrid, Spain",
    availability: "limited",
    bio: "MLOps engineer who turns one-off notebooks into reproducible, monitored machine learning pipelines.",
    about: [
      "Mateo builds the infrastructure that lets data scientists ship models without waiting on anyone: feature stores, training pipelines, model registries and drift monitoring.",
      "He believes a model is not done until it can be retrained, redeployed and rolled back by someone who did not build it.",
    ],
    skills: ["MLOps", "Kubeflow", "MLflow", "Python", "Feature stores", "Model monitoring", "Kubernetes"],
    stats: [
      { label: "Years of practice", value: "9" },
      { label: "Pipelines in production", value: "40+" },
      { label: "Retraining time saved", value: "85%" },
    ],
    experience: [
      { role: "MLOps Engineer", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "ML Platform Engineer", organization: "Telmar Retail", period: "2018 – 2022", summary: "Built the model platform behind pricing and demand forecasting." },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["priya-raman", "hannah-weber", "yuki-tanaka"],
    activity: [
      { date: "2026-10-05", text: "Moved the Claims Triage Assistant evaluations into CI.", href: "/works/claims-triage-assistant" },
      { date: "2025-09-25", text: "Published “MLOps: from notebook to pipeline”.", href: "/insights/mlops-from-notebook-to-pipeline" },
    ],
    testimonials: [
      { text: "Before Mateo, a model release took a month. Now our data scientists do it on a Tuesday afternoon.", name: "Lucía Moreno", title: "Head of Data, Telmar Retail" },
    ],
  },
  {
    slug: "yuki-tanaka",
    name: "Yuki Tanaka",
    role: "Data Engineer",
    craft: "intelligence",
    location: "Amsterdam, Netherlands",
    availability: "booked",
    bio: "Data engineer who builds governed, streaming data platforms that analysts and models can rely on.",
    about: [
      "Yuki designs data platforms for manufacturing and transport: streaming ingestion, tested transformations and data contracts that stop upstream changes from breaking downstream reports.",
      "Yuki believes data quality is a team sport and writes the tests with the people who own the source systems.",
    ],
    skills: ["Data engineering", "Apache Kafka", "dbt", "Spark", "Data contracts", "Snowflake"],
    stats: [
      { label: "Years of practice", value: "10" },
      { label: "Data sources integrated", value: "300+" },
      { label: "Daily events processed", value: "2B" },
    ],
    experience: [
      { role: "Data Engineer", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Senior Data Engineer", organization: "Rijnspoor", period: "2017 – 2022", summary: "Built the sensor data platform for a national rail fleet." },
      { role: "Analytics Engineer", organization: "Kobe Precision", period: "2014 – 2017" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["mateo-alvarez", "oliver-bennett", "morgan-lee"],
    activity: [
      { date: "2026-06-24", text: "Presented data contracts at the guild's intelligence circle." },
      { date: "2024-11-15", text: "Completed the Predictive Maintenance Platform data layer.", href: "/works/predictive-maintenance-platform" },
    ],
    testimonials: [
      { text: "For the first time our analysts trust the numbers before they present them. That is Yuki's work.", name: "Joost van Dam", title: "Director of Data, Rijnspoor" },
    ],
  },
  {
    slug: "oliver-bennett",
    name: "Oliver Bennett",
    role: "Machine Learning Engineer",
    craft: "intelligence",
    location: "Edinburgh, United Kingdom",
    availability: "available",
    bio: "ML engineer focused on computer vision and predictive maintenance for heavy industry.",
    about: [
      "Oliver builds machine learning systems that work in harsh places: rail depots, wind farms and factory floors. Models run at the edge when the network cannot be trusted and explain their alerts to the engineers who act on them.",
      "He came to software from mechanical engineering and still thinks in failure modes first.",
    ],
    skills: ["Computer vision", "Predictive maintenance", "PyTorch", "Edge ML", "Time-series analysis", "Python"],
    stats: [
      { label: "Years of practice", value: "9" },
      { label: "Models at the edge", value: "1,200" },
      { label: "Unplanned downtime cut", value: "38%" },
    ],
    experience: [
      { role: "ML Engineer", organization: "Coding Craftsman Guild", period: "2023 – now" },
      { role: "Data Scientist", organization: "Forth Renewables", period: "2018 – 2023", summary: "Predicted turbine gearbox failures weeks ahead from vibration data." },
      { role: "Mechanical Engineer", organization: "Clyde Dynamics", period: "2014 – 2018" },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["yuki-tanaka", "kwame-mensah", "lucas-ferreira"],
    activity: [
      { date: "2026-09-29", text: "Mentored the guild's first intelligence apprentice cohort." },
      { date: "2024-12-02", text: "Shipped the Predictive Maintenance Platform.", href: "/works/predictive-maintenance-platform" },
    ],
    testimonials: [
      { text: "Oliver's models caught failures our best engineers would have missed, and told them why.", name: "Agnieszka Brandt", title: "Head of Fleet Engineering, Rijnspoor" },
    ],
  },

  /* ── Native ───────────────────────────────────────────────── */
  {
    slug: "ana-kovac",
    name: "Ana Kovač",
    role: "Senior iOS Engineer",
    craft: "native",
    location: "Ljubljana, Slovenia",
    availability: "available",
    bio: "iOS engineer who builds polished, accessible Swift apps and the modular architecture behind them.",
    about: [
      "Ana has shipped iOS apps for banks, airlines and health providers. She is at her best in large SwiftUI codebases, where clear module boundaries and fast builds decide how quickly a team can move.",
      "Ana runs the guild's Apple platforms circle and reviews every native release for accessibility.",
    ],
    skills: ["Swift", "SwiftUI", "iOS", "Modular architecture", "XCTest", "VoiceOver accessibility"],
    stats: [
      { label: "Years of practice", value: "10" },
      { label: "Apps shipped", value: "16" },
      { label: "Crash-free sessions", value: "99.9%" },
    ],
    experience: [
      { role: "Senior iOS Engineer", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "iOS Lead", organization: "Alpina Air", period: "2017 – 2022", summary: "Rebuilt the booking app in SwiftUI with a team of nine." },
      { role: "Mobile Developer", organization: "Studio Triglav", period: "2014 – 2017" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com" },
    ],
    collaborators: ["lena-zhou", "rafael-costa", "elif-yilmaz"],
    activity: [
      { date: "2026-05-07", text: "Published “SwiftUI in a large codebase”.", href: "/insights/swiftui-in-a-large-codebase" },
      { date: "2025-10-20", text: "Released the Kestrel retail banking apps.", href: "/works/retail-banking-mobile-apps" },
    ],
    testimonials: [
      { text: "Ana's app was the first release in our history to go out with no hotfix in the first month.", name: "Ole Strand", title: "Head of Digital, Kestrel Bank" },
    ],
  },
  {
    slug: "rafael-costa",
    name: "Rafael Costa",
    role: "Android Engineer",
    craft: "native",
    location: "Porto, Portugal",
    availability: "limited",
    bio: "Android engineer who builds offline-first Kotlin apps that run well on every device, not only the newest.",
    about: [
      "Rafael writes Android apps in Kotlin and Jetpack Compose for retail, banking and field work. He tests on low-end devices first, because that is where most users are.",
      "He contributes to several open-source Compose libraries and leads the guild's Android code review rotation.",
    ],
    skills: ["Kotlin", "Android", "Jetpack Compose", "Room", "Offline-first design", "Kotlin Coroutines"],
    stats: [
      { label: "Years of practice", value: "9" },
      { label: "Apps shipped", value: "12" },
      { label: "Play Store rating", value: "4.7" },
    ],
    experience: [
      { role: "Android Engineer", organization: "Coding Craftsman Guild", period: "2023 – now" },
      { role: "Senior Android Developer", organization: "Douro Commerce", period: "2018 – 2023", summary: "Cut app size by half and doubled conversion on entry-level phones." },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["ana-kovac", "lena-zhou", "ingrid-solberg"],
    activity: [
      { date: "2025-10-20", text: "Released the Kestrel Android app.", href: "/works/retail-banking-mobile-apps" },
      { date: "2025-08-14", text: "Published “Offline-first Android, done right”.", href: "/insights/offline-first-android-done-right" },
    ],
    testimonials: [
      { text: "Rafael made our app fast on the phones our customers actually own. Sales followed.", name: "Joana Pires", title: "Product Director, Douro Commerce" },
    ],
  },
  {
    slug: "ingrid-solberg",
    name: "Ingrid Solberg",
    role: "Cross-Platform Mobile Lead",
    craft: "native",
    location: "Oslo, Norway",
    availability: "booked",
    bio: "Mobile lead who shares business logic across iOS and Android without giving up native feel.",
    about: [
      "Ingrid leads mobile teams that need to ship on both platforms with one team. She uses Kotlin Multiplatform to share the core and keeps every screen fully native.",
      "She has led the mobile track for three health products, where offline data and privacy are not optional.",
    ],
    skills: ["Kotlin Multiplatform", "Swift", "Kotlin", "Mobile architecture", "HealthKit", "Technical leadership"],
    stats: [
      { label: "Years of practice", value: "12" },
      { label: "Shared code", value: "70%" },
      { label: "Mobile teams led", value: "5" },
    ],
    experience: [
      { role: "Cross-Platform Mobile Lead", organization: "Coding Craftsman Guild", period: "2021 – now" },
      { role: "Head of Mobile", organization: "Pulsewell", period: "2019 – 2021", summary: "Built the mobile team and the first patient app." },
      { role: "Mobile Engineer", organization: "Fjord Apps", period: "2013 – 2019" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["james-whitfield", "rafael-costa", "lena-zhou"],
    activity: [
      { date: "2026-07-01", text: "Started a Kotlin Multiplatform engagement for a Nordic health insurer." },
      { date: "2022-11-30", text: "Completed the Pulsewell mobile rebuild.", href: "/works/fractional-cto-for-a-health-scale-up" },
    ],
    testimonials: [
      { text: "Ingrid gave us one team, two great apps and a codebase we could hire into.", name: "Sanna Holm", title: "CEO, Pulsewell" },
    ],
  },
  {
    slug: "kwame-mensah",
    name: "Kwame Mensah",
    role: "Native Developer",
    craft: "native",
    location: "Accra, Ghana (remote)",
    availability: "available",
    bio: "Native developer for rugged tablets and desktop tools, built for people who work far from good Wi-Fi.",
    about: [
      "Kwame builds native apps for technicians, inspectors and operators: Android tablets in depots, desktop tools in control rooms. Offline sync, Bluetooth hardware and long battery life are his daily concerns.",
      "He writes desktop apps in Rust with Tauri when a web wrapper would be too heavy.",
    ],
    skills: ["Kotlin", "Rust", "Tauri", "Bluetooth LE", "Offline sync", "Android enterprise"],
    stats: [
      { label: "Years of practice", value: "8" },
      { label: "Devices in the field", value: "3,000+" },
      { label: "Sync conflicts lost", value: "0" },
    ],
    experience: [
      { role: "Native Developer", organization: "Coding Craftsman Guild", period: "2023 – now" },
      { role: "Mobile Engineer", organization: "Volta Grid", period: "2018 – 2023", summary: "Built the inspection app used by every substation technician." },
    ],
    links: [{ label: "GitHub", href: "https://github.com" }],
    collaborators: ["oliver-bennett", "lena-zhou", "ana-kovac"],
    activity: [
      { date: "2026-10-11", text: "Open-sourced an offline sync library for Kotlin." },
      { date: "2024-12-02", text: "Shipped the depot technician tablet app.", href: "/works/predictive-maintenance-platform" },
    ],
    testimonials: [
      { text: "Our technicians stopped carrying paper. Kwame's app simply never lost their work.", name: "Esi Owusu", title: "Operations Director, Volta Grid" },
    ],
  },

  /* ── Experience ───────────────────────────────────────────── */
  {
    slug: "clara-dubois",
    name: "Clara Dubois",
    role: "UX Researcher",
    craft: "experience",
    location: "Paris, France",
    availability: "available",
    bio: "UX researcher who turns interviews and usability tests into decisions a product team can act on this sprint.",
    about: [
      "Clara runs user research for complex products: insurance, healthcare and B2B tools. She is known for fast, lightweight studies that answer one question well rather than ten questions badly.",
      "She trains guild designers and engineers to run their own usability tests.",
    ],
    skills: ["User research", "Usability testing", "Service design", "Journey mapping", "Survey design", "Workshop facilitation"],
    stats: [
      { label: "Years of practice", value: "10" },
      { label: "Users interviewed", value: "1,500+" },
      { label: "Studies run", value: "120" },
    ],
    experience: [
      { role: "UX Researcher", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Research Lead", organization: "Assurance Lumière", period: "2017 – 2022", summary: "Built the insurer's first in-house research practice." },
      { role: "Service Designer", organization: "Atelier Nord", period: "2014 – 2017" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["samira-patel", "hannah-weber", "elif-yilmaz"],
    activity: [
      { date: "2026-08-19", text: "Ran claims handler research for the Claims Triage Assistant.", href: "/works/claims-triage-assistant" },
      { date: "2026-06-18", text: "Published “User research on a deadline”.", href: "/insights/user-research-on-a-deadline" },
    ],
    testimonials: [
      { text: "Clara found in two weeks what our roadmap had been guessing at for two years.", name: "Émilie Roux", title: "Chief Product Officer, Assurance Lumière" },
    ],
  },
  {
    slug: "jonas-becker",
    name: "Jonas Becker",
    role: "Design Engineer",
    craft: "experience",
    location: "Hamburg, Germany",
    availability: "limited",
    bio: "Design engineer who builds design systems in React and closes the gap between Figma and production.",
    about: [
      "Jonas works where design meets code. He builds component libraries, design tokens and the documentation sites that make a design system usable by every team.",
      "He has led design system programmes for a public broadcaster and two municipal governments.",
    ],
    skills: ["Design systems", "React", "Design tokens", "Storybook", "CSS architecture", "Figma"],
    stats: [
      { label: "Years of practice", value: "11" },
      { label: "Components shipped", value: "400+" },
      { label: "Teams on his systems", value: "35" },
    ],
    experience: [
      { role: "Design Engineer", organization: "Coding Craftsman Guild", period: "2021 – now" },
      { role: "Design System Lead", organization: "Elbe Broadcasting", period: "2016 – 2021", summary: "Unified twelve web products on one design system." },
    ],
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "Dribbble", href: "https://dribbble.com" },
    ],
    collaborators: ["samira-patel", "maya-goldberg", "tomasz-wojcik"],
    activity: [
      { date: "2026-09-15", text: "Released version 3 of the guild's design token tooling." },
      { date: "2023-10-10", text: "Launched the Northmoor public sector design system.", href: "/works/public-sector-design-system" },
    ],
    testimonials: [
      { text: "Jonas got designers and developers speaking the same language. Our releases got faster and calmer.", name: "Friederike Lang", title: "Head of Digital, Elbe Broadcasting" },
    ],
  },
  {
    slug: "elif-yilmaz",
    name: "Elif Yılmaz",
    role: "Senior Product Designer",
    craft: "experience",
    location: "Istanbul, Türkiye",
    availability: "booked",
    bio: "Product designer for fintech and mobile, turning complex financial tasks into simple, trusted flows.",
    about: [
      "Elif designs mobile banking, payments and investment products. She starts every project by mapping where customers hesitate, then designs the flows that remove the hesitation.",
      "Her interaction design work has won two national design awards and lowered support calls for every client she has worked with.",
    ],
    skills: ["Product design", "Interaction design", "Mobile UX", "Prototyping", "Figma", "UX writing"],
    stats: [
      { label: "Years of practice", value: "9" },
      { label: "Products designed", value: "20" },
      { label: "Support calls reduced", value: "35%" },
    ],
    experience: [
      { role: "Senior Product Designer", organization: "Coding Craftsman Guild", period: "2023 – now" },
      { role: "Lead Designer", organization: "Boğaz Pay", period: "2018 – 2023", summary: "Designed the wallet app used by four million customers." },
      { role: "UI Designer", organization: "Pera Studio", period: "2015 – 2018" },
    ],
    links: [{ label: "Dribbble", href: "https://dribbble.com" }],
    collaborators: ["ana-kovac", "rafael-costa", "clara-dubois"],
    activity: [
      { date: "2026-11-12", text: "Judged the guild's annual apprentice design challenge." },
      { date: "2025-10-20", text: "Shipped the Kestrel retail banking app design.", href: "/works/retail-banking-mobile-apps" },
    ],
    testimonials: [
      { text: "Elif made opening an account feel like a two-minute task, because it now is.", name: "Ole Strand", title: "Head of Digital, Kestrel Bank" },
    ],
  },
  {
    slug: "maya-goldberg",
    name: "Maya Goldberg",
    role: "Accessibility Specialist",
    craft: "experience",
    location: "Dublin, Ireland",
    availability: "available",
    bio: "Accessibility specialist who makes WCAG compliance part of the design system, not an audit at the end.",
    about: [
      "Maya helps teams build accessible products from the first sketch. She audits against WCAG 2.2, but she would much rather fix the component library so the same issue never appears twice.",
      "She tests with disabled users on every engagement and brings their feedback straight to the team.",
    ],
    skills: ["Accessibility", "WCAG 2.2", "Inclusive design", "Screen reader testing", "ARIA", "European Accessibility Act"],
    stats: [
      { label: "Years of practice", value: "12" },
      { label: "Audits completed", value: "90+" },
      { label: "Products at WCAG AA", value: "25" },
    ],
    experience: [
      { role: "Accessibility Specialist", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Accessibility Lead", organization: "Liffey Digital Services", period: "2016 – 2022", summary: "Led accessibility for the national public service portal." },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["jonas-becker", "samira-patel"],
    activity: [
      { date: "2026-06-28", text: "Briefed guild clients on the European Accessibility Act." },
      { date: "2025-03-11", text: "Published “Accessibility belongs in the design system”.", href: "/insights/accessibility-belongs-in-the-design-system" },
    ],
    testimonials: [
      { text: "Maya did not just fix our accessibility issues. She made it impossible for us to create new ones.", name: "Ciarán Doyle", title: "Digital Director, Northmoor Council" },
    ],
  },

  /* ── Delivery ─────────────────────────────────────────────── */
  {
    slug: "fiona-gallagher",
    name: "Fiona Gallagher",
    role: "Engineering Director",
    craft: "delivery",
    location: "Dublin, Ireland",
    availability: "limited",
    bio: "Engineering director who provides technical leadership to teams that need direction more than headcount.",
    about: [
      "Fiona steps in when engineering organisations stall: unclear priorities, slow releases, tired teams. She sets a direction, fixes the delivery system and grows the leaders who will run it after she leaves.",
      "She coaches the guild's tech leads and writes about technical leadership for people who never asked to be managers.",
    ],
    skills: ["Technical leadership", "Engineering management", "DORA metrics", "Team topologies", "Coaching", "Hiring"],
    stats: [
      { label: "Years of practice", value: "16" },
      { label: "Teams led", value: "22" },
      { label: "Leaders coached", value: "40+" },
    ],
    experience: [
      { role: "Engineering Director", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "VP Engineering", organization: "Corrib Travel", period: "2017 – 2022", summary: "Grew engineering from 30 to 120 people while doubling release frequency." },
      { role: "Engineering Manager", organization: "Shannon Software", period: "2011 – 2017" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["chris-novak", "katarina-horvat", "pieter-de-vries"],
    activity: [
      { date: "2026-04-22", text: "Published “Technical leadership without the title”.", href: "/insights/technical-leadership-without-the-title" },
      { date: "2024-09-18", text: "Led delivery on the Alpenhof transformation strategy.", href: "/works/logistics-transformation-strategy" },
    ],
    testimonials: [
      { text: "Fiona gave our engineers a direction and our managers a backbone. Both are still there.", name: "Seán Murphy", title: "CEO, Corrib Travel" },
    ],
  },
  {
    slug: "pieter-de-vries",
    name: "Pieter de Vries",
    role: "Agile Delivery Coach",
    craft: "delivery",
    location: "Utrecht, Netherlands",
    availability: "available",
    bio: "Delivery coach who helps teams plan honestly, release often and measure what actually matters.",
    about: [
      "Pieter coaches product teams through the move from big-bang projects to continuous delivery. He replaces status theatre with flow metrics and short feedback loops.",
      "He is sceptical of frameworks and enthusiastic about whatever helps a team ship on Thursday.",
    ],
    skills: ["Agile delivery", "Kanban", "Flow metrics", "Forecasting", "OKRs", "Facilitation"],
    stats: [
      { label: "Years of practice", value: "14" },
      { label: "Teams coached", value: "60+" },
      { label: "Lead time reduced", value: "55%" },
    ],
    experience: [
      { role: "Agile Delivery Coach", organization: "Coding Craftsman Guild", period: "2021 – now" },
      { role: "Agile Coach", organization: "Domstad Bank", period: "2015 – 2021", summary: "Moved twenty teams from quarterly releases to weekly." },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["chris-novak", "erik-lindqvist", "fiona-gallagher"],
    activity: [
      { date: "2026-05-30", text: "Coached product teams through the platform rollout.", href: "/works/internal-developer-platform" },
      { date: "2025-02-19", text: "Published “Estimates that survive contact”.", href: "/insights/estimates-that-survive-contact" },
    ],
    testimonials: [
      { text: "Pieter replaced our steering committee slides with one chart everybody understood.", name: "Ruud Hendriks", title: "CIO, Domstad Bank" },
    ],
  },
  {
    slug: "aisha-rahman",
    name: "Aisha Rahman",
    role: "Technical Programme Manager",
    craft: "delivery",
    location: "Manchester, United Kingdom",
    availability: "booked",
    bio: "Programme manager for multi-team launches with regulators, partners and hard deadlines.",
    about: [
      "Aisha runs complex programmes where several teams, vendors and a regulator must land on the same date. She makes dependencies visible early and keeps risk registers short and current.",
      "She has delivered three regulated banking launches and a national rail ticketing upgrade.",
    ],
    skills: ["Programme management", "Release planning", "Risk management", "Vendor management", "Regulatory delivery"],
    stats: [
      { label: "Years of practice", value: "13" },
      { label: "Programmes delivered", value: "15" },
      { label: "Launch dates missed", value: "0" },
    ],
    experience: [
      { role: "Technical Programme Manager", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Senior Programme Manager", organization: "Pennine Rail", period: "2016 – 2022", summary: "Delivered smart ticketing across 400 stations." },
      { role: "Project Manager", organization: "Irwell Systems", period: "2012 – 2016" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["chris-novak", "ana-kovac", "elif-yilmaz"],
    activity: [
      { date: "2026-02-10", text: "Started the delivery lead role on a regulated payments launch." },
      { date: "2025-10-20", text: "Landed the Kestrel app launch on its committed date.", href: "/works/retail-banking-mobile-apps" },
    ],
    testimonials: [
      { text: "Aisha kept four teams, two vendors and our regulator in step. We launched on the day we promised.", name: "Ole Strand", title: "Head of Digital, Kestrel Bank" },
    ],
  },
  {
    slug: "diego-santos",
    name: "Diego Santos",
    role: "Product Delivery Lead",
    craft: "delivery",
    location: "Barcelona, Spain",
    availability: "available",
    bio: "Delivery lead who connects product discovery to delivery so teams build the right thing, quickly.",
    about: [
      "Diego leads product teams from discovery to release. He keeps the backlog small, the outcomes measurable and the stakeholders close to the work.",
      "Before delivery, Diego was a developer, which helps him spot when a plan is about to meet reality.",
    ],
    skills: ["Product delivery", "Product discovery", "Scrum", "Roadmapping", "Stakeholder management", "Outcome metrics"],
    stats: [
      { label: "Years of practice", value: "11" },
      { label: "Products launched", value: "18" },
      { label: "Stakeholder NPS", value: "+72" },
    ],
    experience: [
      { role: "Product Delivery Lead", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Delivery Manager", organization: "Ciutat Digital", period: "2017 – 2022", summary: "Ran delivery for the city's resident services portal." },
      { role: "Software Developer", organization: "Ramblas Tech", period: "2013 – 2017" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["jonas-becker", "maya-goldberg", "chris-novak"],
    activity: [
      { date: "2026-09-08", text: "Ran a guild workshop on outcome-based roadmaps." },
      { date: "2023-10-10", text: "Delivered the Northmoor design system programme.", href: "/works/public-sector-design-system" },
    ],
    testimonials: [
      { text: "Diego kept us honest about outcomes. Every release had a reason, and we could see it work.", name: "Ciarán Doyle", title: "Digital Director, Northmoor Council" },
    ],
  },

  /* ── Digital consultancy ──────────────────────────────────── */
  {
    slug: "katarina-horvat",
    name: "Katarina Horvat",
    role: "Technology Strategy Consultant",
    craft: "digital-consultancy",
    location: "Zagreb, Croatia",
    availability: "limited",
    bio: "Strategy consultant who builds digital transformation roadmaps that teams can actually deliver.",
    about: [
      "Katarina helps leadership teams decide where technology should change the business, then turns that into a sequenced, costed roadmap. Her roadmaps are built with the engineers who will deliver them.",
      "She has advised logistics, manufacturing and retail groups across Central Europe.",
    ],
    skills: ["Digital transformation", "Technology strategy", "Operating model design", "Business cases", "Roadmapping"],
    stats: [
      { label: "Years of practice", value: "15" },
      { label: "Roadmaps delivered", value: "35" },
      { label: "Value identified", value: "€120M" },
    ],
    experience: [
      { role: "Technology Strategy Consultant", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Head of Digital Strategy", organization: "Adria Group", period: "2016 – 2022", summary: "Led the group's digital transformation across nine companies." },
      { role: "Management Consultant", organization: "Sava Partners", period: "2011 – 2016" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["daniel-okafor", "fiona-gallagher", "erik-lindqvist"],
    activity: [
      { date: "2025-05-20", text: "Published “Transformation roadmaps that ship”.", href: "/insights/transformation-roadmaps-that-ship" },
      { date: "2024-09-18", text: "Delivered the Alpenhof transformation strategy.", href: "/works/logistics-transformation-strategy" },
    ],
    testimonials: [
      { text: "Katarina's roadmap was the first strategy document our engineers asked to read.", name: "Markus Hofer", title: "COO, Alpenhof Logistics" },
    ],
  },
  {
    slug: "james-whitfield",
    name: "James Whitfield",
    role: "Fractional CTO",
    craft: "digital-consultancy",
    location: "Bristol, United Kingdom",
    availability: "available",
    bio: "Fractional CTO for start-ups and scale-ups that need senior technical leadership before they need a full-time hire.",
    about: [
      "James has been CTO three times and fractional CTO for a dozen companies. He sets technical direction, hires the first engineering leaders and gets the company ready for investor due diligence.",
      "He leaves when the company can hire its own CTO, and usually helps pick them.",
    ],
    skills: ["Fractional CTO", "Technical leadership", "Engineering hiring", "Investor readiness", "Architecture review", "Build vs buy"],
    stats: [
      { label: "Years of practice", value: "20" },
      { label: "Companies advised", value: "15" },
      { label: "Capital raised by clients", value: "£90M" },
    ],
    experience: [
      { role: "Fractional CTO", organization: "Coding Craftsman Guild", period: "2021 – now" },
      { role: "CTO", organization: "Severn Analytics", period: "2014 – 2021", summary: "Took the company from seed to acquisition." },
      { role: "Head of Engineering", organization: "Avon Labs", period: "2009 – 2014" },
    ],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com" },
      { label: "Newsletter", href: "https://substack.com" },
    ],
    collaborators: ["ingrid-solberg", "henrik-jensen", "daniel-okafor"],
    activity: [
      { date: "2026-11-25", text: "Started a fractional CTO engagement with a climate-tech start-up." },
      { date: "2022-11-30", text: "Handed Pulsewell over to its first full-time CTO.", href: "/works/fractional-cto-for-a-health-scale-up" },
    ],
    testimonials: [
      { text: "James gave us a CTO's judgement two days a week, and a team that no longer needed him by the end.", name: "Sanna Holm", title: "CEO, Pulsewell" },
    ],
  },
  {
    slug: "leila-moradi",
    name: "Leila Moradi",
    role: "Enterprise Architect",
    craft: "digital-consultancy",
    location: "Vienna, Austria",
    availability: "booked",
    bio: "Enterprise architect who simplifies application landscapes and aligns IT investment with business strategy.",
    about: [
      "Leila maps large application landscapes, finds the duplication and builds target architectures that cut cost and risk. Her capability maps are designed to be read by executives, not only architects.",
      "She has led architecture for insurers, utilities and logistics groups through mergers and cloud adoption.",
    ],
    skills: ["Enterprise architecture", "Application portfolio management", "TOGAF", "Cloud strategy", "Capability mapping", "IT governance"],
    stats: [
      { label: "Years of practice", value: "18" },
      { label: "Applications rationalised", value: "600+" },
      { label: "Run cost reduced", value: "28%" },
    ],
    experience: [
      { role: "Enterprise Architect", organization: "Coding Craftsman Guild", period: "2023 – now" },
      { role: "Chief Architect", organization: "Donau Versicherung", period: "2015 – 2023", summary: "Halved the application estate after two mergers." },
      { role: "Solutions Architect", organization: "Wiener Systemhaus", period: "2008 – 2015" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["daniel-okafor", "katarina-horvat", "nadia-haddad"],
    activity: [
      { date: "2026-03-26", text: "Led an application portfolio review for an Austrian utility." },
      { date: "2024-09-18", text: "Built the target architecture for Alpenhof Logistics.", href: "/works/logistics-transformation-strategy" },
    ],
    testimonials: [
      { text: "Leila turned 300 applications into a one-page picture our board could make decisions from.", name: "Thomas Gruber", title: "CIO, Donau Versicherung" },
    ],
  },
  {
    slug: "henrik-jensen",
    name: "Henrik Jensen",
    role: "Technical Due Diligence Lead",
    craft: "digital-consultancy",
    location: "Copenhagen, Denmark",
    availability: "available",
    bio: "Due diligence lead who tells investors what the technology is really worth, and what it will cost to scale.",
    about: [
      "Henrik leads technology due diligence for private equity and venture investors. In two to four weeks his team assesses architecture, code quality, security, team and scalability, and reports the risks in plain language with a cost attached.",
      "After a deal closes, he often stays on to help the company act on the findings.",
    ],
    skills: ["Technology due diligence", "Code quality assessment", "Scalability review", "Security assessment", "Value creation plans", "M&A integration"],
    stats: [
      { label: "Years of practice", value: "19" },
      { label: "Deals assessed", value: "70+" },
      { label: "Deal value reviewed", value: "€4B" },
    ],
    experience: [
      { role: "Technical Due Diligence Lead", organization: "Coding Craftsman Guild", period: "2022 – now" },
      { role: "Operating Partner, Technology", organization: "Øresund Equity", period: "2016 – 2022", summary: "Led technology diligence and post-deal plans for the portfolio." },
      { role: "CTO", organization: "Nyhavn Software", period: "2009 – 2016" },
    ],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com" }],
    collaborators: ["amara-nwosu", "daniel-okafor", "james-whitfield"],
    activity: [
      { date: "2026-03-09", text: "Published “What technology due diligence really checks”.", href: "/insights/what-technology-due-diligence-really-checks" },
      { date: "2025-07-22", text: "Delivered a Series B technology assessment.", href: "/works/series-b-technology-due-diligence" },
    ],
    testimonials: [
      { text: "Henrik's report changed the price we paid and the first hundred days after we paid it.", name: "Sofie Kragh", title: "Partner, Halcyon Capital" },
    ],
  },
];

export { members };
