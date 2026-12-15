import { notFound } from "next/navigation";
import { experiences } from "@/data/resort";
import { ActivityPage } from "@/components/activities";

export function generateStaticParams() {
  return experiences.map(({ slug }) => ({ slug }));
}

async function findItem(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return experiences.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/experiences/[slug]">) {
  const item = await findItem(params);
  return { title: item.title, description: item.intro };
}

export default async function Detail({ params }: PageProps<"/experiences/[slug]">) {
  return <ActivityPage item={await findItem(params)} group="Experiences" path="/experiences" />;
}
