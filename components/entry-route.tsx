import { Suspense } from "react";
import { EntryFallback, EntryScreen } from "@/components/entry-screen";
import { getSeed } from "@/lib/content";
import type { Kind } from "@/lib/types";

export function EntryRoute({
  kind,
  params,
}: {
  kind: Kind;
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<EntryFallback />}>
      <Resolved kind={kind} params={params} />
    </Suspense>
  );
}

async function Resolved({
  kind,
  params,
}: {
  kind: Kind;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <EntryScreen kind={kind} slug={slug} seed={getSeed(kind, slug) ?? null} />;
}
