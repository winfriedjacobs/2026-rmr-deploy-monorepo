import type React from "react";

export const LoadingError: React.FC<{ message: string }> = ({ message }) => (
  <div>Fehler beim Laden der Daten: {message}</div>
);
