import { stories } from "@/data/journal";
import { Banner, Invitation } from "@/components/sections";
import { PostCard } from "@/components/blog";

export const metadata = {
  title: "The Vireya Blog",
  description: "Stories, recipes and local guides from the Vireya team in Bali.",
};

export default function Journal() {
  const [latest, ...archive] = stories;
  return (
    <>
      <Banner image="aerial" label="Notes from Bali" title="The Vireya Blog" />
      <div className="container space">
        <PostCard story={latest} featured />
        <section className="blog-archive top-line">
          <h2>More stories</h2>
          <div className="features post-pair">
            {archive.map((story) => (
              <PostCard key={story.slug} story={story} />
            ))}
          </div>
        </section>
      </div>
      <Invitation />
    </>
  );
}
