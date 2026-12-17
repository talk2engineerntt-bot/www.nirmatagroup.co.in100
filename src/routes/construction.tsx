import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home";

export const Route = createFileRoute("/construction")({
  component: ConstructionPage,
  head: () => ({
    meta: [
      { title: "Construction Services · Nirmata Group" },
      {
        name: "description",
        content: "Site works in sequence: enabling, setting out, foundation, buildings, roads, drainage, services and landscaping.",
      },
    ],
  }),
});

function ConstructionPage() {
  return <HomePage section="construction" />;
}
