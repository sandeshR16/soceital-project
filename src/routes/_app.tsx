import { createFileRoute } from "@tanstack/react-router";
import { AgriShell } from "@/components/AgriShell";

export const Route = createFileRoute("/_app")({
  component: AgriShell,
});