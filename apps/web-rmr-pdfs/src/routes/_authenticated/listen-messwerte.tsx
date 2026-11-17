import { createFileRoute } from "@tanstack/react-router";
import { ListenMesswerte } from "~/listen-messwerte/components/ListenMesswerte";

export const Route = createFileRoute("/_authenticated/listen-messwerte")({
  component: ListenMesswerte,
});
