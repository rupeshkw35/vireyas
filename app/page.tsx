import { Hero } from "@/components/hero";
import { BlogSection } from "@/components/blog";
import { Facilities } from "@/components/facilities";
import { Reviews } from "@/components/reviews";
import { FeatureCards, Questions, RoomCards, Split, TextLink, Invitation } from "@/components/sections";
import { experiences, rooms } from "@/data/resort";

export default function Home() {
  return (
    <>
      <Hero />
      <div id="welcome">
        <Split
          image="aerial"
          label="Welcome to Vireya"
          title={
            <>
              At the edge of <em>Uluwatu</em>
            </>
          }
        >
          <p>
            Between a grove of coconut palms and the limestone cliffs of southern Bali, 28 rooms, suites
            and villas look out over the Indian Ocean.
          </p>
          <p>
            Follow the garden paths to a breakfast table by the sea, an afternoon in the spa or a quiet
            swim as the fishing boats return.
          </p>
          <TextLink href="/about">Discover the resort</TextLink>
        </Split>
      </div>
      <section className="sand space">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Accommodation</div>
              <h2>Rooms &amp; Suites</h2>
            </div>
            <TextLink href="/rooms">View all rooms</TextLink>
          </div>
          <RoomCards items={rooms.slice(1, 3)} />
        </div>
      </section>
      <Facilities />
      <section className="container space top-line">
        <div className="section-head">
          <div>
            <div className="eyebrow">Explore Bali</div>
            <h2>Island experiences</h2>
          </div>
          <TextLink href="/services">Resort services</TextLink>
        </div>
        <FeatureCards items={experiences} path="/experiences" />
      </section>
      <Reviews />
      <BlogSection />
      <section className="faq-layout container space top-line">
        <div>
          <div className="eyebrow">Before you arrive</div>
          <h2>Common questions</h2>
          <TextLink href="/faqs">All FAQs</TextLink>
        </div>
        <Questions />
      </section>
      <Invitation contact />
    </>
  );
}
