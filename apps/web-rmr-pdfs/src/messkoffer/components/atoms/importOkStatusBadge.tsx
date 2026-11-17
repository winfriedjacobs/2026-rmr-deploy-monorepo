import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "~/components/ui/badge";

export function ImportOkStatusBadge({ children }: { children: ReactNode }) {
  return (
    <Badge
      variant="outline"
      className="text-[10pt] border border-gray-500 bg-green-100 "
    >
      <Check className="h-4 w-4" />
      {children}
    </Badge>
  );
}
