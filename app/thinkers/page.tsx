import type { Metadata } from "next";
import { CollectionScreen } from "@/components/collection-screen";

export const metadata: Metadata = { title: "人物" };

export default function ThinkersPage() {
  return <CollectionScreen kind="thinker" />;
}
