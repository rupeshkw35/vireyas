import { Banner, Split, TextLink } from "@/components/sections";

export const metadata = {
  title: "Spa & Wellness",
  description: "Explore open-air massage pavilions, Balinese treatments and morning yoga at Vireya.",
};

export default function Wellness() {
  return (
    <>
      <Banner image="spa" label="The garden spa" title="Spa & Wellness" />
      <section className="detail container space">
        <div className="prose">
          <div className="eyebrow">Open daily · 9 am to 8 pm</div>
          <h2>Among the frangipani</h2>
          <p>
            Our treatment rooms open to a quiet garden at the back of the resort. Choose a single
            pavilion or share a space for two. Arrive fifteen minutes early for tea and a conversation
            with your therapist.
          </p>
          <TextLink href="/contact?topic=spa">Request a treatment</TextLink>
        </div>
        <div className="facts">
          <h3>Treatment menu</h3>
          <dl>
            {[
              ["Balinese massage", "60 min · $75"],
              ["Coconut body polish", "45 min · $60"],
              ["Garden facial", "60 min · $85"],
              ["Couples ritual", "90 min · $220 for two"],
            ].map(([name, price]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{price}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <div className="sand">
        <Split image="yoga" label="Ocean pavilion" title="A quiet beginning">
          <p>
            Join a small group on the deck at 7 am for gentle movement and a pot of ginger tea. Morning
            yoga is included with every stay.
          </p>
          <TextLink href="/experiences/morning-yoga">Discover morning yoga</TextLink>
        </Split>
      </div>
    </>
  );
}
