import { createFileRoute } from "@tanstack/react-router";
import { DesignerBoard } from "@/components/designer-board";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <DesignerBoard />;
}
