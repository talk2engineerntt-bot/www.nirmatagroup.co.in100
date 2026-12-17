import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
  head: () => ({
    meta: [
      { title: "Inchara Organic Home Products · Nirmata Group" },
      { name: "description", content: "INCHARA Products: food, chemical-free personal care, organic home care and pooja." },
    ],
  }),
});

function ProductsPage() {
  return <HomePage section="products" />;
}
