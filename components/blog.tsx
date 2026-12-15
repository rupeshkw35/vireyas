import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { stories, type Story } from "@/data/journal";
import { Picture } from "./photo";
import { TextLink } from "./sections";

export function PostMeta({ story }: { story: Story }) {
  return (
    <div className="post-meta">
      <span className="eyebrow">{story.category}</span>
      <time dateTime={story.date}>
        {new Date(story.date).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })}
      </time>
    </div>
  );
}

export function PostCard({ story, featured = false }: { story: Story; featured?: boolean }) {
  const Heading = featured ? "h2" : "h3";
  return (
    <Link
      href={"/blog/" + story.slug}
      className={"card post-card" + (featured ? " featured-post" : "")}
      aria-label={"Read article: " + story.title}
    >
      <div className="card-image">
        <Picture
          name={story.photo}
          sizes={featured ? "(max-width: 720px) 100vw, 66vw" : "(max-width: 720px) 100vw, 48vw"}
        />
      </div>
      <div className="post-summary">
        <PostMeta story={story} />
        <Heading>{story.title}</Heading>
        <p>{story.intro}</p>
        <span className="text-link">
          Read article <ArrowRight size={18} />
        </span>
      </div>
    </Link>
  );
}

export function BlogSection({ current }: { current?: Story }) {
  const posts = stories.filter((s) => s.slug !== current?.slug).slice(0, current ? 2 : 3);
  return (
    <section
      id={current ? undefined : "blog"}
      aria-label={current ? "Related posts" : "Blog"}
      className={current ? "sand space" : "space"}
    >
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Island journal</div>
            <h2>
              {current ? "More from" : "From"} the <em>blog</em>
            </h2>
          </div>
          <TextLink href="/blog">View all posts</TextLink>
        </div>
        <div className={current ? "features post-pair" : "features"}>
          {posts.map((story) => (
            <PostCard key={story.slug} story={story} />
          ))}
        </div>
      </div>
    </section>
  );
}
