import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/components/AppPages";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [
    { title: "Crop Health Dashboard | AgriVision AI" },
    { name: "description", content: "Review your AgriVision crop health overview, illustrative scan data, and recent field checks." },
    { property: "og:title", content: "Crop Health Dashboard | AgriVision AI" },
    { property: "og:description", content: "A clear view of crop scans, visible symptoms, and recent field checks." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: DashboardPage,
});