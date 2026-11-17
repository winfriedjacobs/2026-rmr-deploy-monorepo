import { Check, TriangleAlert, X } from "lucide-react";

import type { ImportOmitOrNull } from "~/messkoffer/typesAndSchemas/ImportOmitOrNull";

export function ImportStatusIcon({
  toBeIgnored,
}: {
  toBeIgnored: ImportOmitOrNull;
}) {
  return toBeIgnored === "IMPORT" ? (
    <Check className="h-4 w-4" />
  ) : toBeIgnored === "OMIT" ? (
    <X className="h-4 w-4" />
  ) : (
    <TriangleAlert data-icon="inline-start" />
  );
}
