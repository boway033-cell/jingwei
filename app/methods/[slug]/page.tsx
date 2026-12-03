import type { Metadata } from "next";
import { EntryRoute } from "@/components/entry-route";
import { methods } from "@/lib/content";

export function generateStaticParams() {
  return methods.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = methods.find((entry) => entry.slug === slug);
  return { title: item?.title ?? "研究方法" };
}

export default function MethodEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  return <EntryRoute kind="method" params={params} />;
}
