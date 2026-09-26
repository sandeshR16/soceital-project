import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/components/AppPages";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [
    { title: "Farmer Profile | AgriVision AI" },
    { name: "description", content: "Manage farm details and alert preferences in your AgriVision AI prototype." },
    { property: "og:title", content: "Farmer Profile | AgriVision AI" },
    { property: "og:description", content: "Update the farm details and alert preferences for your field workspace." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: ProfilePage,
});