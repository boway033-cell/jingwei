import type { Metadata } from "next";
import { EntryRoute } from "@/components/entry-route";
import { thinkers } from "@/lib/content";

export function generateStaticParams() {
  return thinkers.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = thinkers.find((entry) => entry.slug === slug);
  return { title: item?.name ?? "人物" };
}

export default function ThinkerEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  return <EntryRoute kind="thinker" params={params} />;
}
