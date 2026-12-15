import { stories } from "@/data/journal";
import { Banner, Invitation, Split, TextLink } from "@/components/sections";

export const metadata = {
  title: "Island Journal",
  description: "Stories, recipes and local guides from the Vireya team in Bali.",
};

export default function Journal() {
  return (
    <>
      <Banner image="coast" label="Notes from Bali" title="Island Journal" />
      <div className="journal">
        {stories.map((story, i) => (
          <Split
            image={story.photo}
            title={story.title}
            key={story.slug}
            label={story.category + " · " + story.date}
            flip={i % 2 === 0}
          >
            <p>{story.intro}</p>
            <TextLink href={"/blog/" + story.slug}>Read story</TextLink>
          </Split>
        ))}
      </div>
      <Invitation />
    </>
  );
}
