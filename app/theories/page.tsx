import type { Metadata } from "next";
import { CollectionScreen } from "@/components/collection-screen";

export const metadata: Metadata = { title: "理论" };

export default function TheoriesPage() {
  return <CollectionScreen kind="theory" />;
}
