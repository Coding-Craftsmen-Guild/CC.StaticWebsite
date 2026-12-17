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
    sections: {
      numbers:
        "Software craftsmanship is measured in systems that keep running. These figures cover the custom software development, backend engineering and full-stack delivery the guild's software craftsmen have done for product companies, scale-ups and enterprises.",
      toolbox:
        "The guild picks the stack for the problem, not the CV. Most software architecture work lands on TypeScript, .NET, Go and Java services, React and Next.js frontends, PostgreSQL and event-driven messaging, with testing and CI built in from the first commit.",
      method:
        "Every engagement follows the same engineering practice: domain-driven design to find the boundaries, API-first contracts between services, test-driven development and continuous delivery, and documentation the next team can use.",
      craftsmen:
        "Senior software engineers and software architects who design scalable systems, build APIs and own code quality from the first sprint to production support. Each one has led backend, frontend or full-stack development for a live product.",
      works:
        "Case studies in software architecture, legacy modernization, SaaS platform development and API design. Each one names the craftsmen, the stack and the measured outcome.",
      insights:
        "Field notes from guild software engineers on architecture decisions, refactoring, testing strategy, microservices versus modular monoliths and maintainable code.",
      credentials:
        "Guild software engineers hold professional certifications in cloud architecture, Kubernetes, Java and .NET development and secure coding. Clients range from scale-ups to banks and insurers, and partnerships with the major cloud platforms keep the guild close to the tools its custom software runs on.",
      testimonials:
        "What product owners and CTOs say about working with guild software craftsmen: maintainable code, honest estimates, clear API design and systems their own engineers could take over and extend after handover.",
    },
    credentials: [
      { label: "Hours of engineering", value: "180k+" },
      { label: "Years combined experience", value: "240" },
      { label: "Systems shipped", value: "130+" },
      { label: "Median test coverage", value: "88%" },
    ],
    technologies: [
      { name: "TypeScript", weight: 3, detail: "52k hrs" },
      { name: ".NET", weight: 3, detail: "41k hrs" },
      { name: "PostgreSQL", weight: 3 },
      { name: "React", weight: 2 },
      { name: "Next.js", weight: 2 },
      { name: "Go", weight: 2 },
      { name: "Java", weight: 2 },
      { name: "Kafka", weight: 2 },
      { name: "GraphQL", weight: 1 },
      { name: "Rust", weight: 1 },
      { name: "Redis", weight: 1 },
      { name: "gRPC", weight: 1 },
      { name: "Playwright", weight: 1 },
      { name: "OpenAPI", weight: 2 },
    ],
    industries: [
      { name: "Banking", weight: 3, detail: "18 projects" },
      { name: "B2B software", weight: 3, detail: "15 projects" },
      { name: "E-commerce", weight: 2, detail: "10 projects" },
      { name: "Insurance", weight: 2, detail: "8 projects" },
      { name: "Logistics", weight: 2, detail: "7 projects" },
      { name: "Public sector", weight: 1, detail: "4 projects" },
      { name: "Private equity", weight: 1, detail: "3 projects" },
      { name: "Healthcare", weight: 1, detail: "3 projects" },
    ],
    certifications: [
      { name: "AWS Certified Developer – Associate", issuer: "Amazon Web Services" },
      { name: "Azure Developer Associate (AZ-204)", issuer: "Microsoft" },
      { name: "Oracle Certified Professional: Java SE 17", issuer: "Oracle" },
      { name: "Certified Kubernetes App Developer", issuer: "CNCF" },
      { name: "Microsoft Partner", issuer: "Partner" },
      { name: "AWS Partner", issuer: "Partner" },
    ],
    benchmarks: {
      heading: "The quality bar",
      items: [
        { label: "Automated test coverage", value: 88, display: "88%" },
        { label: "Releases through CI/CD", value: 100, display: "100%" },
        { label: "Changes reviewed by a second craftsman", value: 100, display: "100%" },
        { label: "Clients who extend the engagement", value: 82, display: "82%" },
      ],
    },
    method: {
      heading: "How a system gets built",
      steps: [
        { title: "Model the domain", description: "Event storming and domain modelling with the people who know the business, before any code." },
        { title: "Design the seams", description: "Service boundaries and API contracts written first, so teams can build in parallel." },
        { title: "Build test-first", description: "Small, reviewed changes behind automated tests, shipped continuously to production." },
        { title: "Hand over", description: "Architecture decision records, runbooks and pairing until your team owns the code." },
      ],
    },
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
    sections: {
      numbers:
        "Cloud engineering is judged on availability, cost and recovery time. These figures cover the cloud migrations, platform engineering and site reliability work guild craftsmen have run on AWS, Azure and Google Cloud.",
      toolbox:
        "Infrastructure as code with Terraform and Pulumi, Kubernetes for workloads that need it, GitOps pipelines and observability with OpenTelemetry. The toolbox favours managed services and fewer moving parts.",
      method:
        "A cloud engagement moves from assessment to operation: measure the current platform, codify it, automate delivery, then run it with SLOs, on-call practice and FinOps reviews.",
      craftsmen:
        "Cloud architects, DevOps engineers and SRE specialists who have migrated data centres, built internal developer platforms and carried the pager for systems that cannot go down.",
      works:
        "Cloud migration case studies, zero-downtime cutovers, Kubernetes platforms and cost optimization programmes, each with the uptime and savings that followed.",
      insights:
        "Writing on cloud architecture, infrastructure as code, Kubernetes, FinOps, incident response and the habits of platform teams that sleep at night.",
      credentials:
        "Cloud craftsmen are certified across AWS, Azure, Google Cloud, Kubernetes and Terraform, and the guild is a partner of the platforms it builds on. Banks, energy companies and healthcare providers trust them with cloud migrations, platform engineering and the uptime of production systems.",
      testimonials:
        "What engineering leaders say after a cloud migration or platform build: zero-downtime cutovers, lower cloud bills, calmer on-call rotations and infrastructure as code their teams understand and keep running.",
    },
    credentials: [
      { label: "Hours of platform work", value: "95k+" },
      { label: "Workloads migrated", value: "1,400" },
      { label: "Median uptime held", value: "99.98%" },
      { label: "Cloud certifications", value: "46" },
    ],
    technologies: [
      { name: "AWS", weight: 3, detail: "38k hrs" },
      { name: "Terraform", weight: 3 },
      { name: "Kubernetes", weight: 3 },
      { name: "Azure", weight: 2 },
      { name: "Google Cloud", weight: 2 },
      { name: "GitHub Actions", weight: 2 },
      { name: "Argo CD", weight: 2 },
      { name: "OpenTelemetry", weight: 2 },
      { name: "Pulumi", weight: 1 },
      { name: "Prometheus", weight: 1 },
      { name: "Grafana", weight: 1 },
      { name: "Cloudflare", weight: 1 },
      { name: "Vault", weight: 1 },
    ],
    industries: [
      { name: "Banking", weight: 3, detail: "16 projects" },
      { name: "E-commerce", weight: 3, detail: "14 projects" },
      { name: "Energy", weight: 2, detail: "9 projects" },
      { name: "Healthcare", weight: 2, detail: "8 projects" },
      { name: "Logistics", weight: 2, detail: "7 projects" },
      { name: "Gaming", weight: 1, detail: "4 projects" },
      { name: "Rail transport", weight: 1, detail: "3 projects" },
      { name: "Media", weight: 1, detail: "3 projects" },
    ],
    certifications: [
      { name: "AWS Solutions Architect – Professional", issuer: "Amazon Web Services" },
      { name: "Azure Solutions Architect Expert", issuer: "Microsoft" },
      { name: "Google Professional Cloud Architect", issuer: "Google Cloud" },
      { name: "Certified Kubernetes Administrator", issuer: "CNCF" },
      { name: "HashiCorp Certified: Terraform Associate", issuer: "HashiCorp" },
      { name: "AWS Partner", issuer: "Partner" },
    ],
    benchmarks: {
      heading: "The reliability record",
      items: [
        { label: "Median uptime across client platforms", value: 99, display: "99.98%" },
        { label: "Infrastructure managed as code", value: 96, display: "96%" },
        { label: "Average cloud cost reduction", value: 34, display: "34%" },
        { label: "Migrations with zero downtime", value: 92, display: "92%" },
      ],
    },
    method: {
      heading: "From audit to on-call",
      steps: [
        { title: "Assess", description: "Map workloads, dependencies, costs and failure modes. Agree the SLOs that matter." },
        { title: "Codify", description: "Every environment described in Terraform or Pulumi, reviewed like application code." },
        { title: "Automate", description: "GitOps pipelines, progressive delivery and automatic rollback on every service." },
        { title: "Operate", description: "Dashboards, alerts, runbooks and a monthly FinOps review your team can keep running." },
      ],
    },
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
    sections: {
      numbers:
        "Applied AI only counts once it is in production. These figures cover the machine learning engineering, data engineering and AI integration work guild craftsmen have shipped and kept running.",
      toolbox:
        "Python and SQL at the core, PyTorch and scikit-learn for modelling, dbt and Spark for data pipelines, and LLM integration through retrieval-augmented generation with evaluation built in.",
      method:
        "The guild runs the full model lifecycle as MLOps: frame the decision, prepare trustworthy data, train and evaluate against a baseline, then deploy with monitoring for drift, cost and fairness.",
      craftsmen:
        "Machine learning engineers, data engineers and AI specialists who have taken predictive models, recommendation systems and generative AI features from notebook to production.",
      works:
        "AI and data case studies: demand forecasting, supply chain optimization, clinical data platforms and LLM assistants, with the accuracy and savings measured after launch.",
      insights:
        "Writing on MLOps, data quality, LLM evaluation, responsible AI and building analytics platforms people trust.",
      credentials:
        "Guild data scientists and machine learning engineers hold certifications in cloud machine learning, data engineering and analytics platforms. Logistics firms, insurers and healthcare providers rely on them for production AI, MLOps and data pipelines that pass audit and stay accurate.",
      testimonials:
        "What data and product leaders say about guild AI work: models that reached production, forecasts that held up, LLM assistants with real evaluation, and data platforms their analysts trust.",
    },
    credentials: [
      { label: "Hours of ML and data work", value: "60k+" },
      { label: "Models in production", value: "85" },
      { label: "Data processed daily", value: "12 TB" },
      { label: "Years combined experience", value: "110" },
    ],
    technologies: [
      { name: "Python", weight: 3, detail: "31k hrs" },
      { name: "PyTorch", weight: 3 },
      { name: "SQL", weight: 3 },
      { name: "dbt", weight: 2 },
      { name: "Spark", weight: 2 },
      { name: "scikit-learn", weight: 2 },
      { name: "MLflow", weight: 2 },
      { name: "LLM APIs", weight: 2 },
      { name: "Airflow", weight: 1 },
      { name: "Snowflake", weight: 1 },
      { name: "pgvector", weight: 1 },
      { name: "Databricks", weight: 1 },
    ],
    industries: [
      { name: "Logistics", weight: 3, detail: "12 projects" },
      { name: "Healthcare", weight: 3, detail: "10 projects" },
      { name: "Insurance", weight: 2, detail: "7 projects" },
      { name: "Retail", weight: 2, detail: "6 projects" },
      { name: "Banking", weight: 2, detail: "5 projects" },
      { name: "Rail transport", weight: 1, detail: "3 projects" },
      { name: "Manufacturing", weight: 1, detail: "2 projects" },
      { name: "Energy", weight: 1, detail: "2 projects" },
    ],
    certifications: [
      { name: "Google Professional ML Engineer", issuer: "Google Cloud" },
      { name: "AWS Certified Machine Learning – Specialty", issuer: "Amazon Web Services" },
      { name: "Azure Data Scientist Associate (DP-100)", issuer: "Microsoft" },
      { name: "Databricks Certified ML Professional", issuer: "Databricks" },
      { name: "Snowflake SnowPro Core", issuer: "Snowflake" },
      { name: "Databricks Partner", issuer: "Partner" },
    ],
    benchmarks: {
      heading: "Models that earn their keep",
      items: [
        { label: "Models monitored for drift", value: 100, display: "100%" },
        { label: "Prototypes that reached production", value: 71, display: "71%" },
        { label: "Average forecast error reduction", value: 38, display: "38%" },
        { label: "Pipelines with data quality tests", value: 94, display: "94%" },
      ],
    },
    method: {
      heading: "The model lifecycle",
      steps: [
        { title: "Frame the decision", description: "Start from the business decision and the cost of being wrong, not from the algorithm." },
        { title: "Prepare the data", description: "Versioned, tested pipelines with lineage, so every prediction can be traced." },
        { title: "Train and evaluate", description: "Beat a simple baseline on held-out data and explain why the model wins." },
        { title: "Deploy and monitor", description: "Shadow releases, drift alerts and retraining on a schedule the team owns." },
      ],
    },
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
    sections: {
      numbers:
        "Mobile apps live or die in the store reviews. These figures cover the iOS development, Android development and cross-platform work guild craftsmen have published to millions of devices.",
      toolbox:
        "Swift and SwiftUI on iOS, Kotlin and Jetpack Compose on Android, with React Native and Flutter where one codebase serves both. Performance is profiled on real devices, not simulators.",
      method:
        "Native work starts on the device: prototype the interaction, set performance budgets, build to each platform's conventions and release in stages with crash and performance monitoring.",
      craftsmen:
        "iOS and Android engineers who know the platform SDKs, App Store and Google Play review rules, offline-first architecture and the performance budgets users feel.",
      works:
        "Mobile app case studies: field service apps, consumer apps and MVPs shipped to both stores, with ratings, crash-free sessions and adoption measured.",
      insights:
        "Writing on mobile performance, offline sync, SwiftUI and Compose, app store releases and choosing between native and cross-platform development.",
      credentials:
        "Native craftsmen hold Apple and Google mobile certifications and publish through the Apple Developer Program. Banks, utilities and health companies trust them with iOS and Android apps that pass store review, handle sensitive data and run well on real devices.",
      testimonials:
        "What product teams say about guild mobile development: higher store ratings, fewer crashes, offline-first apps that work in the field and iOS and Android releases that ship on schedule.",
    },
    credentials: [
      { label: "Hours of mobile engineering", value: "70k+" },
      { label: "Apps in the stores", value: "48" },
      { label: "Average store rating", value: "4.7" },
      { label: "Monthly active users served", value: "9M" },
    ],
    technologies: [
      { name: "Swift", weight: 3, detail: "24k hrs" },
      { name: "Kotlin", weight: 3, detail: "22k hrs" },
      { name: "SwiftUI", weight: 2 },
      { name: "Jetpack Compose", weight: 2 },
      { name: "React Native", weight: 2 },
      { name: "Flutter", weight: 1 },
      { name: "Core Data", weight: 1 },
      { name: "Room", weight: 1 },
      { name: "Firebase", weight: 1 },
      { name: "Fastlane", weight: 2 },
      { name: "Xcode Instruments", weight: 1 },
    ],
    industries: [
      { name: "Banking", weight: 3, detail: "11 projects" },
      { name: "Utilities", weight: 3, detail: "9 projects" },
      { name: "Healthcare", weight: 2, detail: "6 projects" },
      { name: "Logistics", weight: 2, detail: "5 projects" },
      { name: "Retail", weight: 2, detail: "5 projects" },
      { name: "Rail transport", weight: 1, detail: "3 projects" },
      { name: "Hospitality", weight: 1, detail: "2 projects" },
      { name: "Media", weight: 1, detail: "2 projects" },
    ],
    certifications: [
      { name: "Associate Android Developer", issuer: "Google" },
      { name: "App Development with Swift Certified", issuer: "Apple" },
      { name: "Google Professional Cloud Developer", issuer: "Google Cloud" },
      { name: "GIAC Mobile Device Security Analyst", issuer: "GIAC" },
      { name: "Apple Developer Program", issuer: "Partner" },
      { name: "Google Cloud Partner", issuer: "Partner" },
    ],
    benchmarks: {
      heading: "The store record",
      items: [
        { label: "Crash-free sessions", value: 99, display: "99.8%" },
        { label: "Average store rating", value: 94, display: "4.7 / 5" },
        { label: "Cold start under one second", value: 90, display: "90%" },
        { label: "Releases through staged rollout", value: 100, display: "100%" },
      ],
    },
    method: {
      heading: "From prototype to store",
      steps: [
        { title: "Prototype on device", description: "Clickable builds on real phones in week one, tested with the people who will use them." },
        { title: "Set the budgets", description: "Start time, frame rate, app size and battery agreed up front and tracked in CI." },
        { title: "Build per platform", description: "Native conventions on iOS and Android, shared logic where it pays for itself." },
        { title: "Release in stages", description: "Phased rollouts with crash reporting, so a bad build reaches 1% of users, not all." },
      ],
    },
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
    sections: {
      numbers:
        "Good design shows up in adoption, accessibility and conversion. These figures cover the product design, UX research, brand identity and design system work guild craftsmen have delivered.",
      toolbox:
        "Figma for exploration, design tokens and Storybook for the system, and React components in the product repository. Research runs on interviews, usability tests and analytics.",
      method:
        "Experience work moves from research to code: understand the people, define the design system, prototype and test, then ship components the engineers can use the same day.",
      craftsmen:
        "Product designers, UX researchers, brand designers and design system engineers who work in the same repository as the developers and measure their work in the product.",
      works:
        "Case studies in product redesign, design systems, brand identity and UX for complex platforms, with accessibility scores and conversion measured before and after.",
      insights:
        "Writing on design systems, accessibility, UX research, design tokens and the handover between design and engineering.",
      credentials:
        "Guild designers hold accessibility, UX research and product design certifications, and work in Figma and in code. Banks, insurers and public sector teams trust them with design systems, brand identity and WCAG-conformant products used by millions of people.",
      testimonials:
        "What product and brand leads say about guild design work: design systems their engineers adopted, accessible interfaces, clearer brand storytelling and redesigns that lifted conversion and task success.",
    },
    credentials: [
      { label: "Hours of design and research", value: "55k+" },
      { label: "Design systems shipped", value: "22" },
      { label: "Usability sessions run", value: "1,900" },
      { label: "Median accessibility score", value: "98" },
    ],
    technologies: [
      { name: "Figma", weight: 3, detail: "19k hrs" },
      { name: "Design tokens", weight: 3 },
      { name: "React", weight: 2 },
      { name: "Storybook", weight: 2 },
      { name: "Tailwind CSS", weight: 2 },
      { name: "WCAG 2.2", weight: 2 },
      { name: "Framer", weight: 1 },
      { name: "Maze", weight: 1 },
      { name: "Adobe CC", weight: 1 },
      { name: "Motion", weight: 1 },
    ],
    industries: [
      { name: "Banking", weight: 3, detail: "10 projects" },
      { name: "Fintech", weight: 3, detail: "9 projects" },
      { name: "Public sector", weight: 2, detail: "6 projects" },
      { name: "B2B software", weight: 2, detail: "6 projects" },
      { name: "Insurance", weight: 2, detail: "5 projects" },
      { name: "Utilities", weight: 1, detail: "3 projects" },
      { name: "E-commerce", weight: 1, detail: "3 projects" },
      { name: "Healthcare", weight: 1, detail: "2 projects" },
    ],
    certifications: [
      { name: "Certified Accessibility Specialist (CPACC)", issuer: "IAAP" },
      { name: "Web Accessibility Specialist (WAS)", issuer: "IAAP" },
      { name: "NN/g UX Certification", issuer: "Nielsen Norman Group" },
      { name: "Certified Usability Analyst (CUA)", issuer: "Human Factors International" },
      { name: "Google UX Design Certificate", issuer: "Google" },
      { name: "Figma Partner", issuer: "Partner" },
    ],
    benchmarks: {
      heading: "Measured in the product",
      items: [
        { label: "WCAG 2.2 AA conformance", value: 100, display: "100%" },
        { label: "Median Lighthouse accessibility", value: 98, display: "98" },
        { label: "Screens built from the design system", value: 90, display: "90%" },
        { label: "Average task success in testing", value: 87, display: "87%" },
      ],
    },
    method: {
      heading: "From research to code",
      steps: [
        { title: "Research", description: "Interviews, analytics and usability tests to find what people actually need." },
        { title: "Define the system", description: "Tokens, type, colour and components agreed once and used everywhere." },
        { title: "Prototype and test", description: "Realistic prototypes tested with users before a line of production code." },
        { title: "Ship as code", description: "Components in the product repository, documented in Storybook, owned by the team." },
      ],
    },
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
    image: "/imagery/musashi.png",
    sections: {
      numbers:
        "Delivery is the craft of shipping on time without cutting corners. These figures cover the technical leadership, project delivery and product management guild craftsmen have provided.",
      toolbox:
        "Lightweight agile delivery: Jira or Linear for flow, roadmaps tied to outcomes, DORA metrics for engineering health and clear written decisions for stakeholders.",
      method:
        "Every engagement runs through four phases: discovery to agree the problem, shaping to fix scope and budget, build in short cycles, then launch and hand over with the metrics in place.",
      craftsmen:
        "Delivery leads, technical project managers and product managers who assemble guild teams, run the roadmap and stay accountable to the client until launch.",
      works:
        "Case studies in MVP delivery, programme rescue, product launches and multi-team coordination, with dates, budgets and outcomes stated plainly.",
      insights:
        "Writing on technical leadership, roadmaps, estimation, stakeholder management and the first ninety days of a delivery engagement.",
      credentials:
        "Delivery leads hold project management, agile and product certifications from PMI, Scrum.org and Axelos. Banks, insurers, energy firms and start-ups trust them with technical leadership, programme delivery and launches that land on the agreed date and budget.",
      testimonials:
        "What sponsors and founders say about guild delivery leadership: honest roadmaps, clear stakeholder communication, projects launched on time and teams that kept shipping after the guild handed over.",
    },
    credentials: [
      { label: "Hours of delivery leadership", value: "48k+" },
      { label: "Projects launched", value: "210" },
      { label: "Delivered on the agreed date", value: "93%" },
      { label: "Largest team led", value: "40" },
    ],
    technologies: [
      { name: "Scrum", weight: 3 },
      { name: "Kanban", weight: 3 },
      { name: "Linear", weight: 2 },
      { name: "Jira", weight: 2 },
      { name: "DORA metrics", weight: 2 },
      { name: "OKRs", weight: 2 },
      { name: "Shape Up", weight: 1 },
      { name: "Notion", weight: 1 },
      { name: "Miro", weight: 1 },
      { name: "SAFe", weight: 1 },
    ],
    industries: [
      { name: "Logistics", weight: 3, detail: "14 projects" },
      { name: "Banking", weight: 3, detail: "12 projects" },
      { name: "Insurance", weight: 2, detail: "8 projects" },
      { name: "Energy", weight: 2, detail: "7 projects" },
      { name: "Public sector", weight: 2, detail: "6 projects" },
      { name: "E-commerce", weight: 1, detail: "4 projects" },
      { name: "Healthcare", weight: 1, detail: "3 projects" },
      { name: "B2B software", weight: 1, detail: "3 projects" },
    ],
    certifications: [
      { name: "PMP", issuer: "PMI" },
      { name: "Professional Scrum Master II", issuer: "Scrum.org" },
      { name: "Professional Scrum Product Owner II", issuer: "Scrum.org" },
      { name: "PRINCE2 Practitioner", issuer: "Axelos" },
      { name: "SAFe Release Train Engineer", issuer: "Scaled Agile" },
      { name: "Atlassian Partner", issuer: "Partner" },
    ],
    benchmarks: {
      heading: "The delivery record",
      items: [
        { label: "Launched on the agreed date", value: 93, display: "93%" },
        { label: "Delivered within budget", value: 89, display: "89%" },
        { label: "Client satisfaction", value: 96, display: "4.8 / 5" },
        { label: "Teams still shipping a year later", value: 85, display: "85%" },
      ],
    },
    method: {
      heading: "From discovery to launch",
      steps: [
        { title: "Discover", description: "Two weeks with the stakeholders to agree the problem, the users and what success means." },
        { title: "Shape", description: "Scope, budget and team fixed in writing, with the risks named up front." },
        { title: "Build", description: "Two-week cycles with a working demo every time and a roadmap that stays honest." },
        { title: "Launch and hand over", description: "Go-live plan, metrics in place and a team ready to carry the product forward." },
      ],
      cta: {
        text: "Every delivery engagement starts with a paid discovery: two to four weeks that turn an idea into a scoped, costed plan.",
        label: "How discovery works",
        href: "/discovery",
      },
    },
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
    image: "/imagery/craftsmen.png",
    sections: {
      numbers:
        "Advice is only as good as the experience behind it. These figures cover the technology strategy, architecture reviews and technical due diligence guild consultants have delivered.",
      toolbox:
        "Consultants work with proven frameworks: C4 and arc42 for architecture, TOGAF where enterprises expect it, Wardley maps for strategy and DORA metrics for engineering health.",
      method:
        "Every assessment follows the same path: listen to the people, review the systems and the code, recommend with evidence, then leave a roadmap the client can act on.",
      craftsmen:
        "Technology consultants, enterprise architects and former CTOs who run architecture reviews, digital transformation programmes and due diligence for investors.",
      works:
        "Consultancy case studies: legacy modernization roadmaps, cloud strategy, build-versus-buy decisions and technical due diligence for acquisitions.",
      insights:
        "Writing on technology strategy, architecture reviews, rewrite decisions, digital transformation and what investors should ask in technical due diligence.",
      credentials:
        "Guild consultants are certified enterprise architects, cloud architects and security auditors. Investors, insurers and logistics groups trust them with technology strategy, architecture reviews and technical due diligence, backed by partnerships with the main cloud platforms.",
      testimonials:
        "What CEOs, CTOs and investors say about guild consultancy: independent architecture reviews, evidence-based recommendations, due diligence that held up after the deal and roadmaps their teams could act on.",
    },
    credentials: [
      { label: "Hours of advisory work", value: "32k+" },
      { label: "Architecture reviews", value: "160" },
      { label: "Due diligence reports", value: "45" },
      { label: "Years combined experience", value: "120" },
    ],
    technologies: [
      { name: "C4 model", weight: 3 },
      { name: "Wardley maps", weight: 3 },
      { name: "arc42", weight: 2 },
      { name: "DORA metrics", weight: 2 },
      { name: "TOGAF", weight: 2 },
      { name: "ADRs", weight: 2 },
      { name: "ArchiMate", weight: 1 },
      { name: "Team Topologies", weight: 2 },
      { name: "ISO 27001", weight: 1 },
      { name: "SonarQube", weight: 1 },
    ],
    industries: [
      { name: "Private equity", weight: 3, detail: "11 projects" },
      { name: "Insurance", weight: 3, detail: "9 projects" },
      { name: "Logistics", weight: 2, detail: "6 projects" },
      { name: "Healthcare", weight: 2, detail: "5 projects" },
      { name: "Banking", weight: 2, detail: "5 projects" },
      { name: "Energy", weight: 1, detail: "3 projects" },
      { name: "Retail", weight: 1, detail: "2 projects" },
      { name: "Public sector", weight: 1, detail: "2 projects" },
    ],
    certifications: [
      { name: "TOGAF 10 Certified", issuer: "The Open Group" },
      { name: "AWS Solutions Architect – Professional", issuer: "Amazon Web Services" },
      { name: "Certified Information Systems Auditor", issuer: "ISACA" },
      { name: "ISO/IEC 27001 Lead Auditor", issuer: "PECB" },
      { name: "Microsoft Partner", issuer: "Partner" },
      { name: "Google Cloud Partner", issuer: "Partner" },
    ],
    benchmarks: {
      heading: "What the reviews lead to",
      items: [
        { label: "Recommendations adopted by clients", value: 84, display: "84%" },
        { label: "Reviews delivered in under four weeks", value: 90, display: "90%" },
        { label: "Rewrites avoided after assessment", value: 60, display: "60%" },
        { label: "Clients who return for a second review", value: 70, display: "70%" },
      ],
    },
    method: {
      heading: "The assessment framework",
      steps: [
        { title: "Listen", description: "Interviews with leadership and engineers to learn the goals and the pain." },
        { title: "Assess", description: "Architecture, code, delivery and cost reviewed against the same framework every time." },
        { title: "Recommend", description: "Findings ranked by risk and value, each with the evidence behind it." },
        { title: "Roadmap", description: "A sequenced plan with budgets, and craftsmen ready to build it if you want them." },
      ],
    },
  },
];

export { crafts };
