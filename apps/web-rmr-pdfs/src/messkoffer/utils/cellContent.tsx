import { convertStringOrNumberOrDateToString } from "~/messkoffer/components/messkofferDataTable/convertMessdatumUhrzeit";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export function cellContent(
  row: MesskofferImportData,
  key: keyof MesskofferImportData,
): string {
  const value = row[key];
  return convertStringOrNumberOrDateToString(value);
}
