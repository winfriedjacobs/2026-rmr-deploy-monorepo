import { createFileRoute } from "@tanstack/react-router";
import { Messprotokolle } from "~/messprotokolle/components/Messprotokolle";

export const Route = createFileRoute("/_authenticated/messprotokolle")({
  component: Messprotokolle,
});
