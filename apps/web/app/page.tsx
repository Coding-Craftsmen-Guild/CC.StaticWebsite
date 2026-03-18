import { Button, Tag } from "@repo/ui";
import Background from "./components/background";
import { Video } from "lucide-react";

export default function Home() {
  return (
    <>
      <div className='relative grid grid-cols-12 bg-background overflow-hidden'>
    <Background bgVideo="/imagery/ccg-hero_video.webm" />
    <div className='col-span-12 py-3xl px-xl min-h-screen flex flex-col justify-center items-center gap-md z-20 text-center'>
      <Tag label="The Coding Craftsman Guild" />
      <h1>We Engineer<br />Digital Excellence.</h1>
    <p>
    A curated network of elite craftsmen specializing in software, cloud, design, and delivery.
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
          <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)" }} />
          <span className="font-inter text-[10px] text-faint tracking-[0.12em]">SCROLL</span>
        </div>
  </div>
        <div className='relative grid grid-cols-12 bg-background-elevated overflow-hidden border-t border-brand-primary/50'>
    <Background bgImage="/imagery/craftsmen.png" />
    <div className='col-span-12 md:col-span-6 py-2xl px-xl flex flex-col gap-md z-20'>
      <Tag label="History" />
      <h2>The beauty of craftsmanship</h2>
    <p>
    Since ancient times, craftsmen have been revered for their dedication to quality, attention to detail, and mastery of their trade. They create with purpose, infusing their work with passion and skill. In a world of mass production, the craftsman stands as a beacon of individuality and excellence, reminding us of the value of true artistry and the human touch in everything we create.
    </p>
        <div className="col-span-12 flex flex-row gap-sm">
          <Button color="secondary">Learn more about us</Button>
        </div>
      </div>
  </div>
    </>
  )
}
