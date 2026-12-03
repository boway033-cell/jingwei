import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchScreen } from "@/components/search-screen";

export const metadata: Metadata = { title: "检索" };

export default function SearchPage() {
  return (
    <Suspense fallback={<p className="px-6 py-16 text-muted-foreground">正在打开检索…</p>}>
      <SearchScreen />
    </Suspense>
  );
}
