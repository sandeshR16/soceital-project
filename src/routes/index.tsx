import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/AppPages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AgriVision AI | Detect Crop Problems Before They Spread" },
      { name: "description", content: "Explore AI-assisted crop health monitoring, illustrative disease detection, and practical field guidance with AgriVision AI." },
      { property: "og:title", content: "AgriVision AI | Detect Crop Problems Before They Spread" },
      { property: "og:description", content: "AI-assisted crop health monitoring and practical field guidance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});