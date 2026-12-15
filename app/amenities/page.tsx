import { Banner, Intro, AmenitiesList, Split, TextLink } from "@/components/sections";

export const metadata = {
  title: "Amenities",
  description: "Find pool times, fitness facilities, breakfast hours and guest services at Vireya.",
};

export default function Amenities() {
  return (
    <>
      <Banner image="horizon" label="At the resort" title="Amenities" />
      <section className="container space">
        <Intro title="A day around the resort">
          Breakfast, the pool, Wi-Fi, yoga and the fitness studio are included with every room. Spa
          treatments and private arrangements are priced separately.
        </Intro>
        <AmenitiesList />
      </section>
      <div className="sand">
        <Split image="yoga" label="Daily at 7 am" title="Morning on the deck" flip>
          <p>
            Find us at the ocean pavilion for a gentle hour of movement before breakfast. Mats and props
            are provided. Reserve your spot with your host the evening before.
          </p>
          <TextLink href="/experiences/morning-yoga">Morning yoga</TextLink>
        </Split>
      </div>
    </>
  );
}
