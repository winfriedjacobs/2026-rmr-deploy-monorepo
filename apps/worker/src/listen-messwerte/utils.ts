import type { Txt } from "pdfmake-wrapper";
import { horizontalLeft } from "~/common-pdf/format-utils.ts";

export function sparseStackData(
  value1: string | undefined | null,
  value2: string | undefined | null,
) {
  const result: Txt[] = [];
  const value1Trimmed = value1?.trim();
  const value2Trimmed = value2?.trim();
  if (value1Trimmed) {
    result.push(horizontalLeft(value1Trimmed));
  }
  if (value2Trimmed) {
    result.push(horizontalLeft(value2Trimmed));
  }
  return result;
}
