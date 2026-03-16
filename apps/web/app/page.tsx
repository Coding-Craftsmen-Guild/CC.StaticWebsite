import { Tag } from "@repo/ui";

export default function Home() {
  return (
  <div className='relative grid grid-cols-12 bg-background'>
    <div className='col-span-12 lg:col-span-8 p-3xl flex flex-col gap-sm'>
      <Tag label="The Coding Craftsman Guild" />
      <h1>We Engineer<br />Digital Excellence.</h1>
    <p>
    A curated network of elite craftsmen specializing in software, cloud, design, and delivery.
    </p>
      </div>
  </div>)
}
