import { createFileRoute } from "@tanstack/react-router";
import { RecommendationsPage } from "@/components/AppPages";

export const Route = createFileRoute("/_app/recommendations")({
  head: () => ({ meta: [
    { title: "Crop Management Guidance | AgriVision AI" },
    { name: "description", content: "Explore general crop disease, pest, prevention, and environmental monitoring guidance." },
    { property: "og:title", content: "Crop Management Guidance | AgriVision AI" },
    { property: "og:description", content: "Practical demo guidance for monitoring crop symptoms and field conditions." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: RecommendationsPage,
});