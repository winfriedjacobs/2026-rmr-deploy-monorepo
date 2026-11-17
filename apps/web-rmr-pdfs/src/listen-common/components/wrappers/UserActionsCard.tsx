import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";

/**
 * UserActionsCard is a React functional component designed to display a container for a UserActions child component.
 * It provides a styled card layout that includes a header section titled "Aktionen" and a content
 * area that renders the children passed to the component.
 *
 * Props:
 * @prop {React.ReactNode} children - The content to be displayed inside the card's content area.
 */
export const UserActionsCard: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <Card className="shadow-md w-75 h-fit gap-2">
      <CardHeader className="py-4 border-b mb-4">
        <CardTitle className="text-xl">Aktionen</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
};
