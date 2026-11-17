import { createContext, useContext } from "react";
import type { MesskofferImportError } from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export type ContextElement = {
  row: MesskofferImportData;
  error: MesskofferImportError;
};

export const ImportErrorContext = createContext<ContextElement | null>(null);

export function useImportErrorFromContext() {
  const context = useContext(ImportErrorContext);
  if (!context) {
    throw new Error(
      "useImportErrorFromContext must be used within an ImportErrorContext.Provider",
    );
  }
  return context;
}
