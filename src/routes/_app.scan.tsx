import { createFileRoute } from "@tanstack/react-router";
import { ScanPage } from "@/components/AppPages";

export const Route = createFileRoute("/_app/scan")({
  head: () => ({ meta: [
    { title: "Scan a Crop | AgriVision AI" },
    { name: "description", content: "Upload or capture a crop image to explore an illustrative demo analysis in AgriVision AI." },
    { property: "og:title", content: "Scan a Crop | AgriVision AI" },
    { property: "og:description", content: "Prepare a crop photo for an illustrative, AI-assisted demo analysis." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: ScanPage,
});