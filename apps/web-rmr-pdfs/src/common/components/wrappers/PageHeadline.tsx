import type React from "react";

export const PageHeadline: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <h1 className="text-2xl font-bold mb-4">{children}</h1>;
