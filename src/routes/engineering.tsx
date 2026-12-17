import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home";

export const Route = createFileRoute("/engineering")({
  component: EngineeringPage,
  head: () => ({
    meta: [
      { title: "Engineering Services · Nirmata Group" },
      {
        name: "description",
        content: "Line estimate, surveying, soil test, DPR, planning, design, drawing and detailed estimate, consultation, PMC, material testing and lab testing.",
      },
    ],
  }),
});

function EngineeringPage() {
  return <HomePage section="engineering" />;
}
