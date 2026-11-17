import type { ImportOmitOrNull } from "~/messkoffer/typesAndSchemas/ImportOmitOrNull";
import type { MesskofferError } from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export type ImportRow = {
  row: MesskofferImportData | null;
  error: MesskofferError | null;
  fixedImport: boolean;
  importOmitOrNull: ImportOmitOrNull;
};

export type ImportableState =
  | "IMPORTABLE"
  | "IMPORTABLE_REPLACE"
  | "NOT_IMPORTABLE"
  | "OMITTED";
