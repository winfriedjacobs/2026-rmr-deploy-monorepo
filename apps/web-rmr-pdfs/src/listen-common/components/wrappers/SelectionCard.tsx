import type { DmsOrSdmOrDistanz } from "@packages/shared/common/constants/dmsOrSdm";
import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";

interface SelectionCardProps {
  children: React.ReactNode;
  messtyp: DmsOrSdmOrDistanz | null;
}

export const SelectionCard: React.FC<SelectionCardProps> = ({
  children,
  messtyp,
}) => (
  <Card
    className={`shadow-md w-${messtyp === "Distanz" ? 110 : 80} flex-none gap-0`}
  >
    <CardHeader className="py-4 border-b mb-4">
      <CardTitle className="text-xl">Auswahl der Messstellen</CardTitle>
    </CardHeader>
    <CardContent className="pt-2 flex flex-col items-start justify-center gap-8 font-narrow">
      {children}
    </CardContent>
  </Card>
);
