import { notFound } from "next/navigation";
import { services } from "@/data/resort";
import { ActivityPage } from "@/components/activities";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function findItem(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return services.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const item = await findItem(params);
  return { title: item.title, description: item.intro };
}

export default async function Detail({ params }: PageProps<"/services/[slug]">) {
  return <ActivityPage item={await findItem(params)} group="Services" path="/services" />;
}
