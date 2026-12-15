import { Banner, Invitation, Split, TextLink } from "@/components/sections";

export const metadata = {
  title: "About Vireya",
  description: "Meet Vireya, a 28-key garden and clifftop retreat on Bali’s Bukit Peninsula.",
};

export default function About() {
  return (
    <>
      <Banner image="aerial" label="Our story" title="About Vireya" />
      <Split image="villa" label="The resort" title="Built around the trees">
        <p>
          Vireya began with a grove of coconut palms on a limestone headland in Pecatu. The first
          question our builders asked was where to leave a clearing for the afternoon breeze.
        </p>
        <p>
          Today, low pavilions follow the slope of the land. Woven shades throw patterns across teak
          floors. A path between two old trees takes you from the garden rooms to the long edge of the
          pool.
        </p>
        <TextLink href="/rooms">Explore our rooms</TextLink>
      </Split>
      <div className="sand">
        <Split image="kitchen" flip label="Our people" title="A place at our table">
          <p>
            The resort is small enough for the person who greets you at breakfast to remember where you
            went yesterday. Our hosts grew up on the peninsula, and the places they recommend are often
            the ones they visit on a day off.
          </p>
          <p>
            Join a cook in the garden kitchen or ask a skipper to show you where the cliffs meet the sea.
            Both will send you home with a story.
          </p>
          <TextLink href="/experiences">Meet the island</TextLink>
        </Split>
      </div>
      <Split image="coast" label="Our location" title="Bali’s southern shore">
        <p>
          We’re a short drive from Suluban Beach and the headland of Uluwatu. Allow around 60 to 90
          minutes from Ngurah Rai International Airport, depending on traffic.
        </p>
        <TextLink href="/services/airport-transfers">Arrange a transfer</TextLink>
      </Split>
      <Invitation />
    </>
  );
}
