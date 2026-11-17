import type { DmsOrSdmOrDistanz } from "@packages/shared/common/constants/dmsOrSdm";
import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";

type NullwerteOderProtokollwerte = "Nullwerte" | "Messwerte";

interface AuswahlErgebnisCardProps {
  children: React.ReactNode;
  messtyp: DmsOrSdmOrDistanz | null;
  nullwerteOderProtokollwerte: NullwerteOderProtokollwerte;
}

export const AuswahlErgebnisCard: React.FC<AuswahlErgebnisCardProps> = ({
  children,
  messtyp,
  nullwerteOderProtokollwerte,
}) => (
  <Card className="shadow-md flex-1 gap-0 min-w-0 max-w-full">
    <CardHeader className="py-4 border-b mb-4">
      <CardTitle className="text-xl">
        {nullwerteOderProtokollwerte} {messtyp} gemäß Auswahl
      </CardTitle>
    </CardHeader>
    <CardContent className="pt-2 flex flex-col gap-4 font-narrow min-w-0">
      {children}
    </CardContent>
  </Card>
);
