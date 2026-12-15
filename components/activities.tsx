import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Activity } from "@/data/resort";
import { Banner, Checklist, FeatureCards, Intro, Invitation, TextLink } from "./sections";
import { Picture } from "./photo";

export function Activities({
  items,
  path,
  title,
  image,
  children,
}: {
  items: Activity[];
  path: string;
  title: string;
  image: Activity["photo"];
  children: React.ReactNode;
}) {
  return (
    <>
      <Banner title={title} image={image} />
      <section className="container space">
        <Intro title={path === "/services" ? "Our hosts are here to help" : "Out on the peninsula"}>
          {children}
        </Intro>
        <FeatureCards items={items} path={path} />
      </section>
      <Invitation contact />
    </>
  );
}

export function ActivityPage({ item, group, path }: { item: Activity; group: string; path: string }) {
  return (
    <>
      <Banner title={item.title} label={group} image={item.photo} />
      <section className="container space">
        <div className="detail">
          <div className="prose">
            <div className="eyebrow">The details</div>
            <h2>{item.intro}</h2>
            <p>{item.detail}</p>
            <Checklist items={item.include} />
          </div>
          <aside className="facts">
            <h3>Plan ahead</h3>
            <dl>
              {item.facts.map(([label, text]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <Link className="btn" href={"/contact?topic=" + item.slug}>
              Enquire now <ArrowUpRight size={18} />
            </Link>
          </aside>
        </div>
        <div className="panorama">
          <Picture name={item.second} sizes="90vw" />
        </div>
        <TextLink href={path}>All {group.toLowerCase()}</TextLink>
      </section>
    </>
  );
}
