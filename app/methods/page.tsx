import type { Metadata } from "next";
import { CollectionScreen } from "@/components/collection-screen";

export const metadata: Metadata = { title: "研究方法" };

export default function MethodsPage() {
  return <CollectionScreen kind="method" />;
}
