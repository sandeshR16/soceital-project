import { createFileRoute } from "@tanstack/react-router";
import { EnvironmentPage } from "@/components/AppPages";

export const Route = createFileRoute("/_app/environment")({
  head: () => ({ meta: [
    { title: "Farm Environment Monitor | AgriVision AI" },
    { name: "description", content: "View simulated temperature, humidity, soil moisture trends, and crop monitoring alerts." },
    { property: "og:title", content: "Farm Environment Monitor | AgriVision AI" },
    { property: "og:description", content: "Review simulated field conditions and illustrative environmental risk alerts." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: EnvironmentPage,
});