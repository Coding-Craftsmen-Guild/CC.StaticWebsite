import type { Work } from "./types";

// Demo data: fictional engagements.

const image = (slug: string) => `https://picsum.photos/seed/${slug}/1200/800`;

const works: Work[] = [
  {
    slug: "platform-architecture-overhaul",
    title: "Platform Architecture Overhaul",
    client: "Aster Retail",
    industry: "E-commerce",
    year: 2026,
    duration: "9 months",
    crafts: ["cloud", "software"],
    team: ["morgan-lee", "alex-rivers", "taylor-kim"],
    summary:
      "A scalable microservices architecture for a high-traffic e-commerce platform, 40% faster and ready for continuous delivery.",
    image: image("platform-architecture-overhaul"),
    challenge: [
      "Aster's monolith had carried the business for a decade, but every release needed a weekend freeze and the checkout slowed to a crawl on sale days.",
    ],
    approach: [
      "The team mapped the domain first and split the platform along its natural seams: catalogue, checkout, fulfilment and accounts.",
      "Each service moved to the cloud behind the existing storefront, one at a time, with traffic shifted gradually and every step reversible.",
    ],
    outcome: [
      "The last part of the monolith was switched off in month nine. Releases now ship daily, and the platform handled its biggest sale yet without a single incident.",
    ],
    results: [
      { label: "Faster page loads", value: "40%" },
      { label: "Releases per week", value: "12" },
      { label: "Sale-day incidents", value: "0" },
    ],
    testimonial: {
      text: "Morgan's migration plan was the first one our board actually understood. It also worked.",
      name: "Daniel Price",
      title: "VP Engineering, Aster Retail",
    },
  },
  {
    slug: "ai-powered-supply-chain-optimization",
    title: "AI-Powered Supply Chain Optimization",
    client: "Freightline",
    industry: "Logistics",
    year: 2026,
    duration: "6 months",
    crafts: ["intelligence"],
    team: ["priya-raman", "jamie-fox"],
    summary:
      "Machine learning that plans routes and stock levels, cutting delivery times by 25% and operating costs by 15%.",
    image: image("ai-powered-supply-chain-optimization"),
    challenge: [
      "Freightline planned routes and stock by spreadsheet. Demand had become too volatile for the planners to keep up.",
    ],
    approach: [
      "The team built a demand forecast from five years of order history, then a routing model that plans each day's deliveries against it.",
      "Planners kept the final say: every recommendation shows why it was made and can be overridden.",
    ],
    outcome: ["The models run every night and the planners now spend their time on exceptions instead of routine."],
    results: [
      { label: "Shorter delivery times", value: "25%" },
      { label: "Lower operating costs", value: "15%" },
      { label: "Forecast accuracy", value: "92%" },
    ],
  },
  {
    slug: "multitenant-saas-platform",
    title: "Multitenant SaaS Platform",
    client: "Tessellate",
    industry: "B2B software",
    year: 2026,
    duration: "8 months",
    crafts: ["software", "experience"],
    team: ["alex-rivers", "jamie-fox", "samira-patel"],
    summary: "A modular multitenant platform that lets a small team ship features fast without losing quality.",
    image: image("multitenant-saas-platform"),
    challenge: ["Tessellate had product-market fit and a prototype that could not take a second customer."],
    approach: [
      "The team designed a modular architecture with tenant isolation at the data layer, automated provisioning and a design system shared by every module.",
    ],
    outcome: [
      "Tessellate onboarded thirty customers in the first quarter after launch, and their own team now ships most features without guild help.",
    ],
    results: [
      { label: "Tenants in first quarter", value: "30" },
      { label: "Test coverage", value: "94%" },
      { label: "Provisioning time", value: "2 min" },
    ],
    testimonial: {
      text: "Alex left us with a codebase our own team could extend from week one. That is rare.",
      name: "Ines Duarte",
      title: "CTO, Tessellate",
    },
  },
  {
    slug: "field-service-mobile-app",
    title: "Field Service Mobile App",
    client: "Marlow Mobility",
    industry: "Utilities",
    year: 2026,
    duration: "5 months",
    crafts: ["native", "experience"],
    team: ["lena-zhou", "samira-patel"],
    summary: "Native iOS and Android apps that let field engineers work offline and close jobs twice as fast.",
    image: image("field-service-mobile-app"),
    challenge: ["Engineers lost signal on most job sites, and the old web app lost their work with it."],
    approach: [
      "The team built offline-first native apps with a local database that syncs when the signal returns, and designed every screen for one-handed use with gloves on.",
    ],
    outcome: ["Jobs are closed on site instead of back at the depot, and data loss reports dropped to zero."],
    results: [
      { label: "Faster job close-out", value: "2×" },
      { label: "Cold start", value: "0.8 s" },
      { label: "App Store rating", value: "4.8" },
    ],
  },
  {
    slug: "komarov-experience-redesign",
    title: "Komarov Experience Redesign",
    client: "Komarov",
    industry: "Fintech",
    year: 2026,
    duration: "6 months",
    crafts: ["experience"],
    team: ["samira-patel", "alex-rivers"],
    summary: "A UX and UI redesign of a leading fintech app, raising engagement by 30% and satisfaction by 20%.",
    image: image("komarov-experience-redesign"),
    challenge: ["Komarov's app had grown feature by feature. Customers could not find the features they paid for."],
    approach: [
      "The team rebuilt the information architecture around the five tasks customers do most, and delivered a new design system as a coded component library.",
    ],
    outcome: ["The redesign shipped in three stages without disrupting existing customers."],
    results: [
      { label: "More engagement", value: "30%" },
      { label: "Higher satisfaction", value: "20%" },
      { label: "WCAG level", value: "AA" },
    ],
    testimonial: {
      text: "Samira gave our product a voice. Customers noticed within a week.",
      name: "Mila Novak",
      title: "Head of Product, Komarov",
    },
  },
  {
    slug: "from-idea-to-mvp-in-3-months",
    title: "From Idea to MVP in 3 Months",
    client: "Parcelwise",
    industry: "Logistics",
    year: 2025,
    duration: "3 months",
    crafts: ["delivery", "software", "native"],
    team: ["chris-novak", "jamie-fox", "lena-zhou"],
    summary:
      "A market-ready minimum viable product for a start-up, built with agile delivery and CI/CD in twelve weeks.",
    image: image("from-idea-to-mvp-in-3-months"),
    challenge: ["Parcelwise had a funding milestone in three months and nothing built yet."],
    approach: [
      "Chris cut the scope to the one journey that proved the business, and the team shipped it to real users every week from week three.",
    ],
    outcome: ["The MVP launched on schedule and Parcelwise closed its seed round two weeks later."],
    results: [
      { label: "Weeks to launch", value: "12" },
      { label: "Weekly releases", value: "10" },
      { label: "Paying customers at launch", value: "18" },
    ],
    testimonial: {
      text: "Three months from idea to paying customers. Chris never once surprised us with bad news.",
      name: "Arjun Mehta",
      title: "Founder, Parcelwise",
    },
  },
  {
    slug: "zero-downtime-cloud-migration",
    title: "Zero-Downtime Cloud Migration",
    client: "Lumen Games",
    industry: "Gaming",
    year: 2025,
    duration: "4 months",
    crafts: ["cloud"],
    team: ["taylor-kim", "morgan-lee"],
    summary:
      "A live game platform moved between cloud providers without a second of downtime for three million players.",
    image: image("zero-downtime-cloud-migration"),
    challenge: ["Lumen needed to change cloud providers, but its players are online around the clock."],
    approach: [
      "The team ran both clouds side by side, replicated state continuously and moved players region by region behind a global load balancer.",
    ],
    outcome: ["No player noticed the move. Infrastructure costs fell by a third."],
    results: [
      { label: "Downtime", value: "0 s" },
      { label: "Lower infrastructure cost", value: "33%" },
      { label: "Players moved", value: "3M" },
    ],
  },
  {
    slug: "legacy-modernization-roadmap",
    title: "Legacy Modernization Roadmap",
    client: "Meridian Insurance",
    industry: "Insurance",
    year: 2026,
    duration: "10 weeks",
    crafts: ["digital-consultancy", "delivery"],
    team: ["daniel-okafor", "chris-novak"],
    summary: "An independent review of forty legacy systems and a costed three-year modernisation roadmap.",
    image: image("legacy-modernization-roadmap"),
    challenge: ["Meridian's board had approved a full rewrite. The CIO wanted a second opinion first."],
    approach: [
      "Daniel reviewed every system against its business value and cost of change, and interviewed the teams who run them.",
    ],
    outcome: [
      "The roadmap replaced the rewrite with targeted modernisation of two core systems, at a fraction of the cost.",
    ],
    results: [
      { label: "Systems reviewed", value: "40" },
      { label: "Lower programme cost", value: "60%" },
      { label: "Weeks to roadmap", value: "10" },
    ],
    testimonial: {
      text: "Daniel's review saved us a rewrite we did not need and pointed at the two systems we did.",
      name: "Hanna Berg",
      title: "CIO, Meridian Insurance",
    },
  },
  {
    slug: "clinical-data-platform",
    title: "Clinical Data Platform",
    client: "Harbor Health",
    industry: "Healthcare",
    year: 2026,
    duration: "7 months",
    crafts: ["intelligence", "cloud"],
    team: ["priya-raman", "morgan-lee"],
    summary: "A compliant data platform that gives clinicians near-real-time insight across twelve hospitals.",
    image: image("clinical-data-platform"),
    challenge: ["Clinical data sat in twelve hospital systems, and reports took weeks to assemble."],
    approach: [
      "The team built a secure data platform with streaming ingestion, a governed data model and dashboards designed with clinicians.",
    ],
    outcome: ["Reports that took weeks now refresh every fifteen minutes."],
    results: [
      { label: "Hospitals connected", value: "12" },
      { label: "Report refresh", value: "15 min" },
      { label: "Audit findings", value: "0" },
    ],
  },
  {
    slug: "claims-triage-assistant",
    title: "Claims Triage Assistant",
    client: "Meridian Insurance",
    industry: "Insurance",
    year: 2026,
    duration: "7 months",
    crafts: ["intelligence", "software", "experience"],
    team: ["hannah-weber", "amara-nwosu", "mateo-alvarez", "clara-dubois"],
    summary:
      "A generative AI assistant that reads incoming claims, drafts a triage decision and cites its sources, halving handling time.",
    image: image("claims-triage-assistant"),
    challenge: [
      "Meridian's claims handlers spent most of their day reading documents before making a decision that took minutes. Backlogs grew every winter.",
      "Earlier AI pilots had impressed in demos and been quietly abandoned, because nobody could say how often they were wrong.",
    ],
    approach: [
      "Clara shadowed claims handlers for two weeks to learn which decisions were routine and which needed judgement. The assistant was scoped to the routine ones.",
      "Hannah built a retrieval-augmented LLM pipeline that cites the policy clause and claim document behind every suggestion, with an evaluation suite of two thousand real, anonymised claims.",
      "Amara designed the event-driven integration with the claims platform, and Mateo put model evaluation and monitoring into the release pipeline.",
    ],
    outcome: [
      "Handlers now review a drafted decision with its evidence instead of starting from a blank screen. Every suggestion can be accepted, edited or rejected, and every rejection improves the next release.",
    ],
    results: [
      { label: "Less handling time", value: "52%" },
      { label: "Suggestions accepted", value: "81%" },
      { label: "Evaluation cases", value: "2,000" },
    ],
    testimonial: {
      text: "Hannah showed us exactly how good the assistant was before we launched it. No surprises after.",
      name: "Hanna Berg",
      title: "CIO, Meridian Insurance",
    },
  },
  {
    slug: "internal-developer-platform",
    title: "Internal Developer Platform",
    client: "Nordhavn Energy",
    industry: "Energy",
    year: 2026,
    duration: "8 months",
    crafts: ["cloud", "delivery"],
    team: ["erik-lindqvist", "lucas-ferreira", "pieter-de-vries"],
    summary:
      "A self-service platform with paved roads for forty product teams, taking time to first deploy from three weeks to one afternoon.",
    image: image("internal-developer-platform"),
    challenge: [
      "Every Nordhavn team built its own infrastructure. New services waited weeks for tickets, and no two pipelines looked alike.",
    ],
    approach: [
      "Erik interviewed fifteen teams before choosing a single tool, then built golden-path templates on Kubernetes, Terraform and Backstage for the three service types most teams needed.",
      "Lucas added SLOs, dashboards and alerting to every template, so new services were observable from their first deploy. Pieter coached teams through the move one cohort at a time.",
    ],
    outcome: [
      "Adoption was voluntary, and thirty-eight of forty teams moved within six months. The platform team now runs it as an internal product with its own roadmap.",
    ],
    results: [
      { label: "Time to first deploy", value: "4 h" },
      { label: "Teams onboarded", value: "38" },
      { label: "Deployment frequency", value: "5×" },
    ],
    testimonial: {
      text: "Erik's platform cut our time to first deploy from weeks to an afternoon. Teams asked to be onboarded.",
      name: "Karin Åberg",
      title: "CTO, Nordhavn Energy",
    },
  },
  {
    slug: "open-banking-api-platform",
    title: "Open Banking API Platform",
    client: "Vantor Bank",
    industry: "Banking",
    year: 2025,
    duration: "10 months",
    crafts: ["software", "cloud"],
    team: ["sofia-marchetti", "tomasz-wojcik", "nadia-haddad"],
    summary:
      "A secure, versioned partner API platform that took Vantor from three bespoke integrations to over a hundred self-service partners.",
    image: image("open-banking-api-platform"),
    challenge: [
      "Vantor's partners integrated through custom file transfers and one-off endpoints. Each new partner took months and a dedicated engineer.",
    ],
    approach: [
      "Sofia led a contract-first API design: OpenAPI specifications reviewed with partners before a line of code, consistent error models and a clear versioning policy.",
      "Tomasz built the services behind the API with test-driven development, and Nadia designed the security architecture: OAuth 2.0, mutual TLS and policy as code in the deployment pipeline.",
    ],
    outcome: [
      "A developer portal with a sandbox lets partners integrate without talking to the bank. The platform passed its regulatory audit with no findings.",
    ],
    results: [
      { label: "Partners integrated", value: "110" },
      { label: "Average integration time", value: "9 days" },
      { label: "API availability", value: "99.98%" },
    ],
    testimonial: {
      text: "Our partners integrated in days, not months. Sofia's API contracts did half of our sales work.",
      name: "Marta Kowalczyk",
      title: "Head of Partnerships, Vantor Bank",
    },
  },
  {
    slug: "retail-banking-mobile-apps",
    title: "Retail Banking Mobile Apps",
    client: "Kestrel Bank",
    industry: "Banking",
    year: 2025,
    duration: "9 months",
    crafts: ["native", "experience", "delivery"],
    team: ["ana-kovac", "rafael-costa", "elif-yilmaz", "aisha-rahman"],
    summary:
      "New native iOS and Android banking apps with two-minute account opening, launched on the date promised to the regulator.",
    image: image("retail-banking-mobile-apps"),
    challenge: [
      "Kestrel's hybrid app was slow, poorly rated and failed accessibility checks. A regulatory deadline fixed the launch date before the work began.",
    ],
    approach: [
      "Elif redesigned the core journeys around where customers hesitated, starting with account opening and payments.",
      "Ana and Rafael built fully native apps in SwiftUI and Jetpack Compose on a shared API layer, with performance and accessibility budgets enforced in CI.",
      "Aisha ran the programme across four teams, two vendors and the regulator, with a weekly risk review and a single release plan.",
    ],
    outcome: [
      "Both apps launched on the committed date. Ratings rose within a month, and support calls about the app fell by a third.",
    ],
    results: [
      { label: "App Store rating", value: "4.8" },
      { label: "Account opening", value: "2 min" },
      { label: "Fewer support calls", value: "34%" },
    ],
    testimonial: {
      text: "Aisha kept four teams, two vendors and our regulator in step. We launched on the day we promised.",
      name: "Ole Strand",
      title: "Head of Digital, Kestrel Bank",
    },
  },
  {
    slug: "series-b-technology-due-diligence",
    title: "Series B Technology Due Diligence",
    client: "Halcyon Capital",
    industry: "Private equity",
    year: 2025,
    duration: "3 weeks",
    crafts: ["digital-consultancy", "software"],
    team: ["henrik-jensen", "amara-nwosu", "leila-moradi"],
    summary:
      "An independent technology due diligence on a B2B SaaS target, covering architecture, code quality, security and team, in three weeks.",
    image: image("series-b-technology-due-diligence"),
    challenge: [
      "Halcyon was about to lead a Series B round in a fast-growing SaaS company. The product looked strong; nobody on the deal team could judge what sat underneath it.",
    ],
    approach: [
      "Henrik's team interviewed the engineering leadership, reviewed the architecture and ran automated and manual code quality and security assessments.",
      "Amara assessed scalability against the growth plan in the investment case, and Leila reviewed the hosting, licensing and vendor dependencies.",
    ],
    outcome: [
      "The report found a sound core with two costed risks: a single-tenant database that would not reach the planned customer count, and key-person dependency in the platform team. Both became conditions of the investment and the first items of the value creation plan.",
    ],
    results: [
      { label: "Weeks to report", value: "3" },
      { label: "Risks costed", value: "14" },
      { label: "Lines of code reviewed", value: "1.2M" },
    ],
    testimonial: {
      text: "Henrik's report changed the price we paid and the first hundred days after we paid it.",
      name: "Sofie Kragh",
      title: "Partner, Halcyon Capital",
    },
  },
  {
    slug: "predictive-maintenance-platform",
    title: "Predictive Maintenance Platform",
    client: "Rijnspoor",
    industry: "Rail transport",
    year: 2024,
    duration: "11 months",
    crafts: ["intelligence", "cloud", "native"],
    team: ["oliver-bennett", "yuki-tanaka", "kwame-mensah", "lucas-ferreira"],
    summary:
      "Machine learning that predicts train component failures weeks ahead, with a rugged tablet app that puts each alert in front of the right technician.",
    image: image("predictive-maintenance-platform"),
    challenge: [
      "Rijnspoor's fleet produced billions of sensor readings a day, and almost none of them were used. Maintenance ran on fixed schedules, and unplanned failures still took trains out of service.",
    ],
    approach: [
      "Yuki built a streaming data platform for the fleet's sensor data, with data contracts agreed with each train supplier.",
      "Oliver trained failure prediction models for doors, brakes and HVAC, and every alert explains which readings triggered it. Kwame built an offline-first Android tablet app for depot technicians, and Lucas set SLOs for the whole pipeline.",
    ],
    outcome: [
      "Maintenance planners now schedule work from predicted failures, not the calendar. Technicians close alerts on the tablet, and their findings feed the next model.",
    ],
    results: [
      { label: "Less unplanned downtime", value: "38%" },
      { label: "Failures predicted ahead", value: "3 weeks" },
      { label: "Daily sensor events", value: "2B" },
    ],
    testimonial: {
      text: "Oliver's models caught failures our best engineers would have missed, and told them why.",
      name: "Agnieszka Brandt",
      title: "Head of Fleet Engineering, Rijnspoor",
    },
  },
  {
    slug: "logistics-transformation-strategy",
    title: "Logistics Transformation Strategy",
    client: "Alpenhof Logistics",
    industry: "Logistics",
    year: 2024,
    duration: "12 weeks",
    crafts: ["digital-consultancy", "delivery", "cloud"],
    team: ["katarina-horvat", "fiona-gallagher", "leila-moradi", "erik-lindqvist"],
    summary:
      "A digital transformation strategy and three-year roadmap for a mid-sized logistics group, sequenced so every quarter delivers value.",
    image: image("logistics-transformation-strategy"),
    challenge: [
      "Alpenhof had grown through acquisitions and ran four warehouse systems, three transport systems and no shared customer view. Two earlier transformation programmes had stalled.",
    ],
    approach: [
      "Katarina ran workshops with the board and operations to agree the business outcomes first. Leila mapped the application landscape and designed a target architecture, and Erik assessed cloud readiness.",
      "Fiona reviewed the engineering organisation and designed the team structure and delivery model needed to carry out the roadmap.",
    ],
    outcome: [
      "The board approved a roadmap of twelve quarterly increments, each with a measurable outcome. The first increment, a shared customer portal, went live five months later.",
    ],
    results: [
      { label: "Applications retired by plan", value: "11" },
      { label: "Run cost reduction", value: "24%" },
      { label: "Quarterly increments", value: "12" },
    ],
    testimonial: {
      text: "Katarina's roadmap was the first strategy document our engineers asked to read.",
      name: "Markus Hofer",
      title: "COO, Alpenhof Logistics",
    },
  },
  {
    slug: "public-sector-design-system",
    title: "Public Sector Design System",
    client: "Northmoor Council",
    industry: "Public sector",
    year: 2023,
    duration: "8 months",
    crafts: ["experience", "software", "delivery"],
    team: ["jonas-becker", "maya-goldberg", "tomasz-wojcik", "diego-santos"],
    summary:
      "An accessible design system and component library that unified thirty resident services and brought them all to WCAG 2.2 AA.",
    image: image("public-sector-design-system"),
    challenge: [
      "Northmoor's residents met thirty online services with thirty different designs. Most failed accessibility checks, and each fix had to be made thirty times.",
    ],
    approach: [
      "Jonas built the design system as a coded React component library with shared design tokens, documented in Storybook. Maya made accessibility part of every component and tested with disabled residents.",
      "Tomasz migrated the highest-traffic services onto the library, and Diego ran delivery in fortnightly releases with outcome measures agreed with service owners.",
    ],
    outcome: [
      "Every resident service now uses the same components. New services launch in weeks, and accessibility fixes are made once.",
    ],
    results: [
      { label: "Services unified", value: "30" },
      { label: "WCAG level", value: "2.2 AA" },
      { label: "Faster service launch", value: "3×" },
    ],
    testimonial: {
      text: "Maya did not just fix our accessibility issues. She made it impossible for us to create new ones.",
      name: "Ciarán Doyle",
      title: "Digital Director, Northmoor Council",
    },
  },
  {
    slug: "fractional-cto-for-a-health-scale-up",
    title: "Fractional CTO for a Health Scale-up",
    client: "Pulsewell",
    industry: "Healthcare",
    year: 2022,
    duration: "14 months",
    crafts: ["digital-consultancy", "native", "intelligence"],
    team: ["james-whitfield", "ingrid-solberg", "mateo-alvarez"],
    summary:
      "Technical leadership, a rebuilt mobile app and a first production model for a health scale-up on its way to Series A.",
    image: image("fractional-cto-for-a-health-scale-up"),
    challenge: [
      "Pulsewell's founders had a growing patient base, an outsourced app that crashed weekly and investors asking for a technology plan.",
    ],
    approach: [
      "James joined as fractional CTO two days a week: he set the technical strategy, hired the first engineering leads and prepared the company for investor due diligence.",
      "Ingrid rebuilt the patient app with Kotlin Multiplatform and native screens, and Mateo put the first symptom-risk model into production with monitoring and a clinical review loop.",
    ],
    outcome: [
      "Pulsewell closed its Series A with a clean due diligence report and hired a full-time CTO, chosen with James's help, fourteen months after he started.",
    ],
    results: [
      { label: "Crash-free sessions", value: "99.8%" },
      { label: "Engineers hired", value: "9" },
      { label: "Series A raised", value: "£18M" },
    ],
    testimonial: {
      text: "James gave us a CTO's judgement two days a week, and a team that no longer needed him by the end.",
      name: "Sanna Holm",
      title: "CEO, Pulsewell",
    },
  },
];

export { works };
