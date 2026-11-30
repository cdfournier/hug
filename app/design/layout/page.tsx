import type { Metadata } from "next";
import { LayoutPreview } from "./layout-preview";

export const metadata: Metadata = {
  title: "Layout foundation · HUG"
};

export default function LayoutFoundationPage() {
  return <LayoutPreview />;
}
