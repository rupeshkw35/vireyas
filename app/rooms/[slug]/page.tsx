import { notFound } from "next/navigation";
import { rooms } from "@/data/resort";
import { Banner, Checklist, RoomCards, TextLink } from "@/components/sections";
import { StaySearch } from "@/components/stay-search";

export const instant = false;

export function generateStaticParams() {
  return rooms.map(({ slug }) => ({ slug }));
}

async function getRoom(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return rooms.find((r) => r.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/rooms/[slug]">) {
  const room = await getRoom(params);
  return { title: room.title, description: room.intro };
}

export default async function RoomDetail({ params }: PageProps<"/rooms/[slug]">) {
  const room = await getRoom(params);
  return (
    <>
      <Banner image={room.photo} title={room.title} label="Rooms & Suites" />
      <section className="container space">
        <div className="detail">
          <div className="prose">
            <div className="eyebrow">
              {room.size} m² · Up to {room.capacity} guests
            </div>
            <h2>{room.intro}</h2>
            <p>{room.story}</p>
            <p>
              Each stay includes daily breakfast, a welcome fruit basket, filtered water, Wi-Fi and
              morning yoga.
            </p>
          </div>
          <aside className="facts">
            <h3>Inside your stay</h3>
            <Checklist items={[room.bed, ...room.features]} />
            <p>
              From <strong>${room.rate}</strong> per night
            </p>
            <small>USD · Taxes and service included</small>
          </aside>
        </div>
        <StaySearch room={room.slug} />
      </section>
      <section className="container space top-line">
        <div className="section-head">
          <h2>Other retreats</h2>
          <TextLink href="/rooms">All rooms</TextLink>
        </div>
        <RoomCards items={rooms.filter((r) => r.slug !== room.slug).slice(0, 2)} />
      </section>
    </>
  );
}
