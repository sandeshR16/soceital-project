import { createFileRoute } from "@tanstack/react-router";
import { HistoryPage } from "@/components/AppPages";

export const Route = createFileRoute("/_app/history")({
  head: () => ({ meta: [
    { title: "Crop Scan History | AgriVision AI" },
    { name: "description", content: "Search and compare saved crop health checks in your AgriVision AI demo history." },
    { property: "og:title", content: "Crop Scan History | AgriVision AI" },
    { property: "og:description", content: "Review crop checks and illustrative detection results from your field workspace." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: HistoryPage,
});