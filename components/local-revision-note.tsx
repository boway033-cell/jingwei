"use client";

import Link from "next/link";
import { useCorpus } from "@/components/corpus-provider";

export function LocalRevisionNote() {
  const { ready, overrideCount } = useCorpus();
  if (!ready || overrideCount === 0) return null;
  return (
    <p className="mt-4 text-sm text-cinnabar">
      这台浏览器里有 {overrideCount} 条修订，阅读时会盖过同名种子条目。
      <Link href="/settings" className="ml-2 underline-offset-4 hover:underline">
        管理修订
      </Link>
    </p>
  );
}
