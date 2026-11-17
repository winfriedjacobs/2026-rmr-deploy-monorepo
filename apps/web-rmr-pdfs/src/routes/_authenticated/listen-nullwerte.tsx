import { createFileRoute } from "@tanstack/react-router";
import { ListenNullwerte } from "~/listen-nullwerte/components/ListenNullwerte";

export const Route = createFileRoute("/_authenticated/listen-nullwerte")({
  component: ListenNullwerte,
});
