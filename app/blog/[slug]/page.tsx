import { notFound } from "next/navigation";
import { stories } from "@/data/journal";
import { Banner, TextLink } from "@/components/sections";
import { Picture } from "@/components/photo";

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
    <article>
      <Banner title={story.title} label={story.category} image={story.photo} />
      <div className="article container space">
        <div className="eyebrow">Island journal · {story.date}</div>
        <p className="lead">{story.intro}</p>
        {story.sections.map(([title, text], i) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
            {i === 0 && (
              <div className="article-photo">
                <Picture name={story.second} sizes="(max-width:720px) 90vw, 850px" />
              </div>
            )}
          </section>
        ))}
        <div className="article-links">
          <TextLink href={story.link[1]}>{story.link[0]}</TextLink>
          <TextLink href="/blog">More stories</TextLink>
        </div>
      </div>
    </article>
  );
}
