import { Banner, Intro, RoomCards, Invitation } from "@/components/sections";

export const metadata = {
  title: "Rooms & Suites",
  description: "Compare garden rooms, ocean suites, pool villas and a two-bedroom residence at Vireya.",
};

export default function Rooms() {
  return (
    <>
      <Banner title="Rooms & Suites" label="Stay at Vireya" image="suite" />
      <section className="container space">
        <Intro title="Choose your retreat">
          From a garden hideaway for two to an entire home above the water. All rates include breakfast,
          morning yoga, taxes and service.
        </Intro>
        <RoomCards />
      </section>
      <Invitation />
    </>
  );
}
