import type { Metadata } from "next";
import { EntryRoute } from "@/components/entry-route";
import { theories } from "@/lib/content";

export function generateStaticParams() {
  return theories.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = theories.find((entry) => entry.slug === slug);
  return { title: item?.title ?? "理论" };
}

export default function TheoryEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  return <EntryRoute kind="theory" params={params} />;
}
