import { Button, Card, CardContent, CardCtaLink, CardIcon, Tag } from "@repo/ui";
import Background from "./components/background";
import { BrainCircuit, ChevronRight, CloudIcon, CodeIcon, RocketIcon, SmartphoneIcon, SparklesIcon, TruckIcon, Video } from "lucide-react";

export default function Home() {
  return (
    <>
      <div className="relative grid grid-cols-12 bg-background-elevated overflow-hidden">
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
          <div
            className="w-px h-10"
            style={{
              background:
                "linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)",
            }}
          />
          <span className="font-inter text-[10px] text-faint tracking-[0.12em]">
            SCROLL
          </span>
        </div>
      </div>
      <div className="relative grid grid-cols-12 bg-background overflow-hidden border-t border-brand-primary/50">
        <Background bgImage="/imagery/craftsmen.png" />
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
      <div className="relative grid grid-cols-12 bg-background-elevated overflow-hidden border-t border-brand-primary/50">
        <Background bgImage="/imagery/musashi.png" />
        <div className="col-span-12 py-2xl px-xl flex flex-col gap-md z-20">
          <Tag label="Our Crafts" />
                    <h2>The Disciplines We Master.</h2>
                    <p>Every skilled craftsman dedicates his time and effort to excel at his craft. 
                      <br />
                      Because Craftsmanship is the quality that comes from creating with passion, care, and attention to detail.</p>
          <div className="grid grid-cols-12 gap-md">
            <Card className="col-span-4">
              <CardIcon><CodeIcon size={20}/></CardIcon>
              <CardContent title="Software Craft" description="Engineering complex systems with precision and depth." />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon><CloudIcon size={20}/></CardIcon>
              <CardContent title="Cloud Craft" description="Architecting scalable, resilient infrastructure across modern cloud platforms." />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon><BrainCircuit size={20}/></CardIcon>
              <CardContent title="Intelligence Craft" description="Applying AI and data intelligence to solve real-world business problems." />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon><SmartphoneIcon size={20}/></CardIcon>
              <CardContent title="Native Craft" description="Building high-performance native applications for mobile and desktop platforms." />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon><SparklesIcon size={20}/></CardIcon>
              <CardContent title="Experience Craft" description="Crafting intuitive, beautiful interfaces that delight and engage users." />
              <CardCtaLink />
            </Card>
            <Card className="col-span-4">
              <CardIcon><RocketIcon size={20}/></CardIcon>
              <CardContent title="Delivery Craft" description="Streamlining pipelines and processes to ship quality products with confidence." />
              <CardCtaLink />
            </Card>
          </div>
          <div className="col-span-12 flex flex-row gap-sm">
            <Button>Explore All Crafts <ChevronRight size={15} /></Button>
          </div>
        </div>
      </div>
    </>
  );
}
