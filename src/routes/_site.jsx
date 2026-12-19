import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/site/SiteShell";

export const Route = createFileRoute("/_site")({
  component: SiteShell,
});