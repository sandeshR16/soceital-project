import { createFileRoute } from "@tanstack/react-router";
import { ResultPage } from "@/components/AppPages";

export const Route = createFileRoute("/_app/results/$id")({
  head: () => ({ meta: [
    { title: "Crop Scan Result | AgriVision AI" },
    { name: "description", content: "Review an illustrative crop scan result, visible symptom estimate, and general management guidance." },
    { property: "og:title", content: "Crop Scan Result | AgriVision AI" },
    { property: "og:description", content: "An AI-assisted illustrative crop scan result and decision-support guidance." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: ResultPage,
});