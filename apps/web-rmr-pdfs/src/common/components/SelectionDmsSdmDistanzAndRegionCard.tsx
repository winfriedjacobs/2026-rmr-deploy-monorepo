import type React from "react";
import { Card, CardContent, CardTitle } from "~/components/ui/card";

export const SelectionDmsSdmDistanzAndRegionCard: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <Card className="shadow-md gap-1">
      <CardContent className="p-6 flex flex-row flex-wrap items-center gap-x-12 gap-y-4">
        <CardTitle className="text-xl">Filter</CardTitle>
        {children}
      </CardContent>
    </Card>
  );
};
