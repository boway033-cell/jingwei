import type { Metadata } from "next";
import { Suspense } from "react";
import { AskScreen } from "@/components/ask-screen";

export const metadata: Metadata = { title: "问答" };

export default function AskPage() {
  return (
    <Suspense fallback={<p className="px-6 py-16 text-muted-foreground">正在打开问答…</p>}>
      <AskScreen />
    </Suspense>
  );
}
