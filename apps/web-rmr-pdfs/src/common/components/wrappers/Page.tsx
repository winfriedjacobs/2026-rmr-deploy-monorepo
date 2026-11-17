import type React from "react";

export const Page: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-col gap-6 p-6 bg-muted/20 min-h-[calc(100vh-4rem)] rounded-xl border">
    {children}
  </div>
);
