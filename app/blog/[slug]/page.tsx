import { notFound } from "next/navigation";
import { stories } from "@/data/journal";
import { Banner, TextLink } from "@/components/sections";
import { Picture } from "@/components/photo";
import { BlogSection, PostMeta } from "@/components/blog";
import { photos } from "@/data/resort";

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

async function getStory(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return stories.find((story) => story.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const story = await getStory(params);
  return { title: story.title, description: story.intro };
}

export default async function Article({ params }: PageProps<"/blog/[slug]">) {
  const story = await getStory(params);
  return (
    <>
      <article>
        <Banner title={story.title} label="The Vireya Blog" image={story.photo} />
        <div className="article container space">
          <PostMeta story={story} />
          <div className="byline">By {story.author}</div>
          <p className="lead">{story.intro}</p>
          {story.sections.map(([title, text], i) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
              {i === 0 && (
                <figure>
                  <div className="article-photo">
                    <Picture name={story.second} sizes="(max-width:720px) 90vw, 850px" />
                  </div>
                  <figcaption>{photos[story.second]}</figcaption>
                </figure>
              )}
            </section>
          ))}
          <div className="article-links">
            <TextLink href={story.link[1]}>{story.link[0]}</TextLink>
            <TextLink href="/blog">Back to blog</TextLink>
          </div>
        </div>
      </article>
      <BlogSection current={story} />
    </>
  );
}
