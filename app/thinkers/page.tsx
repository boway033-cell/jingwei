import type { Metadata } from "next";
import { Suspense } from "react";
import { ThinkersBrowser } from "@/components/collection-screen";

export const metadata: Metadata = { title: "人物" };

export default function ThinkersPage() {
  return (
    <Suspense fallback={<ThinkersFallback />}>
      <ThinkersBrowser />
    </Suspense>
  );
}

function ThinkersFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <p className="text-xs tracking-[0.18em] text-muted-foreground">人物</p>
      <h1 className="mt-2 font-serif text-4xl sm:text-5xl">人物</h1>
      <p className="mt-4 text-muted-foreground">正在列出人物…</p>
    </div>
  );
}
