import {
  Avatar,
  Button,
  Card,
  CardContent,
  CardCtaLink,
  CardIcon,
  CardImage,
  Tag,
  Carousel3D,
} from "@repo/ui";
import Background from "./components/background";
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

export default function Home() {
  return (
    <>
      <div className="relative grid grid-cols-12 bg-background overflow-hidden">
        <Background bgVideo="/imagery/ccg-hero_video.webm" />
        <div className="col-span-12 py-3xl px-xl min-h-screen flex flex-col justify-center items-center gap-md z-20 text-center">
          <Tag label="The Coding Craftsman Guild" />
          <h1>
            We Engineer
            <br />
            Digital Excellence.
          </h1>
          <p>
            A curated network of elite craftsmen specializing in software,
            cloud, design, and delivery.
          </p>
          <div className="col-span-12 flex flex-row gap-sm">
            <Button color="secondary">Explore our Crafts</Button>
            <Button>
              <Video className="w-4 h-4" />
              Watch video
            </Button>
          </div>
        </div>
        <div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
          <div className="w-px h-10 bg-linear-to-b from-brand-secondary/50 to-transparent" />
          <span className="font-inter text-[10px] text-faint tracking-[0.12em]">
            SCROLL
          </span>
        </div>
      </div>
      <div className="relative grid grid-cols-12 bg-background-elevated overflow-hidden border-t border-brand-primary/50">
        {/* <Background bgImage="/imagery/craftsmen.png" /> */}
        <div className="col-span-12 md:col-span-6 py-2xl px-xl flex flex-col gap-md z-20">
          <Tag label="History" />
          <h2>The beauty of craftsmanship</h2>
          <p>
            Since ancient times, craftsmen have been revered for their
            dedication to quality, attention to detail, and mastery of their
            trade. They create with purpose, infusing their work with passion
            and skill. In a world of mass production, the craftsman stands as a
            beacon of individuality and excellence, reminding us of the value of
            true artistry and the human touch in everything we create.
          </p>
          <div className="col-span-12 flex flex-row gap-sm">
            <Button color="secondary">Learn more about us</Button>
          </div>
        </div>
      </div>
      <div className="relative grid grid-cols-12 bg-background overflow-hidden border-t border-brand-primary/50">
        <Background bgImage="/imagery/swordsmith.webp" />
        <div className="col-span-12 py-2xl px-xl flex flex-col gap-md z-20">
          <Tag label="Our Crafts" />
          <h2>The Disciplines We Master.</h2>
          <p>
            Every skilled craftsman dedicates his time and effort to excel at
            his craft.
            <br />
            Because Craftsmanship is the quality that comes from creating with
            passion, care, and attention to detail.
          </p>
          <div className="grid grid-cols-12 gap-md">
            <Card className="col-span-4">
              <CardIcon>
                <CodeIcon size={20} />
              </CardIcon>
              <CardContent
                title="Software Craft"
                description="Engineering complex systems with precision and depth."
              />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon>
                <CloudIcon size={20} />
              </CardIcon>
              <CardContent
                title="Cloud Craft"
                description="Architecting scalable, resilient infrastructure across modern cloud platforms."
              />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon>
                <BrainCircuit size={20} />
              </CardIcon>
              <CardContent
                title="Intelligence Craft"
                description="Applying AI and data intelligence to solve real-world business problems."
              />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon>
                <SmartphoneIcon size={20} />
              </CardIcon>
              <CardContent
                title="Native Craft"
                description="Building high-performance native applications for mobile and desktop platforms."
              />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon>
                <SparklesIcon size={20} />
              </CardIcon>
              <CardContent
                title="Experience Craft"
                description="Crafting intuitive, beautiful interfaces that delight and engage users."
              />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon>
                <RocketIcon size={20} />
              </CardIcon>
              <CardContent
                title="Delivery Craft"
                description="Streamlining pipelines and processes to ship quality products with confidence."
              />
              <CardCtaLink />
            </Card>
          </div>
          <div className="col-span-12 flex flex-row gap-sm">
            <Button>
              Explore All Crafts <ChevronRight size={15} />
            </Button>
          </div>
        </div>
      </div>
      <div className="relative grid grid-cols-12 bg-background-elevated overflow-hidden border-t border-brand-primary/50">
        <div className="col-span-12 py-2xl px-xl flex flex-col gap-md z-20">
          <Tag label="Portfolio" />
          <h2>Works Created by the Guild.</h2>
          <p>
            Discover a showcase of projects crafted by our guild—ranging from
            robust enterprise platforms and cloud-native solutions to innovative
            mobile apps and immersive user experiences.
            <br />
            Each work reflects our commitment to quality, creativity, and
            technical mastery, demonstrating the breadth and depth of our
            expertise across diverse industries and technologies.
          </p>
          <div className="grid grid-cols-12 gap-md">
            <Card className="col-span-4 relative">
              <div className="absolute left-lg top-lg flex gap-sm">
                <Tag variant="small" label="Cloud Craft" />
              </div>
              <CardImage />
              <CardContent
                title="Platform Architecture Overhaul"
                description="A complete redesign and implementation of a scalable microservices architecture for a high-traffic e-commerce platform, improving performance by 40% and enabling seamless feature rollouts."
              />
              <CardCtaLink label="Explore the work" />
            </Card>
            <Card className="col-span-4 relative">
              <div className="absolute left-lg top-lg flex gap-sm">
                <Tag variant="small" label="Intelligence Craft" />
              </div>
              <CardImage />
              <CardContent
                title="AI-Powered Supply Chain Optimization"
                description="Intelligent automation system leveraging machine learning to optimize supply chain logistics, resulting in a 25% reduction in delivery times and a 15% decrease in operational costs."
              />
              <CardCtaLink label="Explore the work" />
            </Card>
            <Card className="col-span-4 relative">
              <div className="absolute left-lg top-lg flex gap-sm">
                <Tag variant="small" label="Software Craft" />
              </div>
              <CardImage />
              <CardContent
                title="Multitenant SaaS Platform"
                description="Multitenant SaaS application built with a modular architecture, enabling rapid feature development and deployment while maintaining high code quality and scalability."
              />
              <CardCtaLink label="Explore the work" />
            </Card>
            <Card className="col-span-4 relative">
              <div className="absolute left-lg top-lg flex gap-sm">
                <Tag variant="small" label="Native Craft" />
              </div>
              <CardImage />
              <CardContent
                title="Native Craft"
                description="Building high-performance native applications for mobile and desktop platforms."
              />
              <CardCtaLink label="Explore the work" />
            </Card>
            <Card className="col-span-4 relative">
              <div className="absolute left-lg top-lg flex gap-sm">
                <Tag variant="small" label="Experience Craft" />
              </div>
              <CardImage />
              <CardContent
                title="Komarov Experience Redesign"
                description="A comprehensive UX/UI redesign for a leading fintech app, resulting in a 30% increase in user engagement and a 20% boost in customer satisfaction scores."
              />
              <CardCtaLink label="Explore the work" />
            </Card>
            <Card className="col-span-4 relative">
              <div className="absolute left-lg top-lg flex gap-sm">
                <Tag variant="small" label="Delivery Craft" />
              </div>
              <CardImage />
              <CardContent
                title="From idea to MVP in 3 months"
                description="Rapid development and deployment of a minimum viable product (MVP) for a startup, utilizing agile methodologies and CI/CD pipelines to go from concept to market-ready in just three months."
              />
              <CardCtaLink label="Explore the work" />
            </Card>
          </div>
          <div className="col-span-12 flex flex-row gap-sm">
            <Button>
              Explore All Works <ChevronRight size={15} />
            </Button>
          </div>
        </div>
      </div>
      {/* Meet the Craftsmen Section */}
      <div className="relative grid grid-cols-12 bg-background overflow-hidden border-t border-brand-primary/50">
        <Background bgImage="/imagery/craftsman.png" />
        <div className="col-span-12 py-2xl px-xl flex flex-col gap-md z-20">
          <Tag label="The Network" />
          <h2>Meet the Craftsmen.</h2>
          <p>
            Our craftsmen are the heart of the Guild—seasoned experts in their
            fields, blending deep technical skill with a passion for quality and
            mentorship.
            <br /> Each brings a unique perspective and a relentless drive to
            elevate every project, ensuring that our collective work stands as a
            testament to true craftsmanship.
          </p>
          <Carousel3D>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              // Demo data for each craftsman
              const crafts = [
                {
                  tag: "Full-stack engineer",
                  name: "Alex Rivers",
                  desc: "Full-stack engineer passionate about clean code, scalable systems, and mentoring. Alex architects robust apps, leads workshops, and champions best practices. He’s known for thoughtful collaboration, problem-solving, and delivering future-proof solutions.",
                },
                {
                  tag: "Cloud Architect",
                  name: "Morgan Lee",
                  desc: "Cloud architect specializing in resilient, secure infrastructure and DevOps. Morgan leads migrations, empowers teams, and demystifies cloud tech. Her holistic approach ensures scalable, cost-effective, and innovative solutions for every organization.",
                },
                {
                  tag: "Software Engineer",
                  name: "Jamie Fox",
                  desc: "Polyglot developer and agile mentor focused on developer experience and team growth. Jamie builds modular codebases, drives agile adoption, and bridges technical and business needs. He’s a trusted advisor and open-source contributor.",
                },
                {
                  tag: "Cloud Architect",
                  name: "Taylor Kim",
                  desc: "DevOps and automation expert, Taylor champions CI/CD and cloud-native delivery. He builds scalable, self-healing infrastructure, optimizes pipelines, and fosters collaboration. Taylor’s hands-on leadership accelerates modern software delivery.",
                },
                {
                  tag: "Experience Designer",
                  name: "Samira Patel",
                  desc: "UX/UI designer blending creativity and usability. Samira crafts intuitive interfaces, elevates user journeys, and brings digital products to life with a focus on accessibility and delight.",
                },
                {
                  tag: "Delivery Lead",
                  name: "Chris Novak",
                  desc: "Project delivery lead ensuring smooth launches and agile execution. Chris streamlines processes, coordinates teams, and drives projects from concept to completion with precision.",
                },
                {
                  tag: "Native Developer",
                  name: "Lena Zhou",
                  desc: "Mobile and desktop app specialist. Lena builds high-performance native experiences, optimizes for speed and reliability, and adapts solutions for every platform.",
                },
              ];
              const c = crafts[i];
              return (
                <Card key={i}>
                  <div className="flex flex-row gap-md items-center">
                    <div className="shrink-0">
                      <Avatar name={c!.name} className={"w-20 h-20 text-xl"} />
                    </div>
                    <div className="flex flex-col">
                      <h3>{c!.name}</h3>
                      <label className="text-brand-primary">{c!.tag}</label>
                    </div>
                  </div>
                  {/* Description and Button below */}
                  <div className="flex flex-col gap-sm">
                    <p className="text-foreground-light text-sm">{c!.desc}</p>
                  </div>
                  <CardCtaLink label="Explore Profile" />
                </Card>
              );
            })}
          </Carousel3D>
        </div>
      </div>
      {/* Reviews Section */}
      <div className="relative grid grid-cols-12 bg-background-elevated overflow-hidden border-t border-brand-primary/50">
        <div className="col-span-12 py-2xl px-xl flex flex-col gap-md z-20">
          <Tag label="Reviews" />
          <h2>What people say about us</h2>
          <p>
            Discover what our clients and partners have to say about their
            experience with the Coding Craftsman Guild. Our commitment to
            quality, collaboration, and results is reflected in their words.
          </p>
          <Carousel3D autoplay>
            {[
              {
                text: "The Guild delivered beyond our expectations. Their attention to detail and technical expertise turned our vision into a robust, scalable product.",
                name: "Jordan Smith",
                title: "CTO, FinTech Innovations",
                avatar: undefined,
              },
              {
                text: "Working with the Guild was a game-changer. Their team was proactive, communicative, and truly invested in our success.",
                name: "Priya Desai",
                title: "Product Manager, HealthSync",
                avatar: undefined,
              },
              {
                text: "Great expérience with Maksim. Responsive, profound knowledge of Umbraco and expected results delivered within budget.",
                name: "Liam O’Connor",
                title: "Founder, EduNext",
                avatar: undefined,
              },
              {
                text: "Maksim helped us upgrade two of our websites based on the design prototypes that we provided. He did the development (front-end & back-end) and helped us deploy the applications. He is very responsive, communicates clearly and provides a quality service. We can recommend him without any hesitation and are willing to work with him on future projects.",
                name: "Sofia Martinez",
                title: "Head of Design, Komarov",
                avatar: undefined,
              },
              {
                text: "Reliable, innovative, and always professional. The Guild is our go-to partner for all things software and cloud.",
                name: "Markus Weber",
                title: "Operations Lead, SupplyPro",
                avatar: undefined,
              },
            ].map((review, i) => (
              <Card key={i}>
                <div className="flex-1 flex flex-col justify-center items-center gap-md">
                  <p className="text-xl text-center font-medium text-foreground">
                    “{review.text}”
                  </p>
                                   <div className="flex flex-col items-center gap-xs w-full">
                  <div className="flex flex-col items-center">
                    <span className="font-semibold text-sm text-foreground">
                      {review.name}
                    </span>
                    <span className="text-xs text-foreground-light">
                      {review.title}
                    </span>
                  </div>
                </div>
                </div>
                <div className="flex flex-row gap-md items-center pt-md border-t border-brand-primary/20">
                  <div className="shrink-0">
                    <Avatar
                      name={"Maksim Bogunovic"}
                      className={"w-14 h-14 text-lg"}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-foreground">
                      {"Maksim Bogunovic"}
                    </span>
                    <label className="text-brand-primary">
                      {"Founder & Lead Developer"}
                    </label>
                  </div>
                </div>
                <CardCtaLink label="Explore review" />
              </Card>
            ))}
          </Carousel3D>
        </div>
      </div>
    </>
  );
}
