import { Banner, Invitation } from "@/components/sections";
import { reviews } from "@/data/resort";
import { Crest } from "@/components/brand";

export const metadata = {
  title: "Guest Testimonials",
  description: "Guest stories from the rooms, villas and gardens of Vireya.",
};

export default function Testimonials() {
  return (
    <>
      <Banner image="residence" label="Testimonials" title="Guest Stories" />
      <section className="quotes space container">
        {reviews.map(([text, name, room]) => (
          <figure key={name}>
            <Crest />
            <blockquote>“{text}”</blockquote>
            <figcaption>
              {name} · {room}
            </figcaption>
          </figure>
        ))}
      </section>
      <Invitation />
    </>
  );
}
