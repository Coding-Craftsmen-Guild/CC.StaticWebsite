import { Tag } from "@repo/ui";
import Background from "./components/background";

export default function Home() {
  return (
  <div className='relative grid grid-cols-12 bg-background overflow-hidden'>
    <Background bgVideo="/imagery/ccg-hero_video.webm" />
    <div className='col-span-12 lg:col-span-8 p-3xl flex flex-col gap-sm z-20'>
      <Tag label="The Coding Craftsman Guild" />
      <h1>We Engineer<br />Digital Excellence.</h1>
    <p>
    A curated network of elite craftsmen specializing in software, cloud, design, and delivery.
    </p>
      </div>
  </div>)
}
