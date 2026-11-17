import { TableCell, TableRow } from "~/components/ui/table";
import { keysAndHeadersOfMesskofferImportDataSchema } from "~/messkoffer/components/messkofferDataTable/constants";
import { useMesskofferDataTableStore } from "~/messkoffer/components/messkofferDataTable/store/store";
import { WithoutNullwerteDMSErrorCell } from "~/messkoffer/components/messkofferDataTable/WithoutNullwerteDMSErrorRow/WithoutNullwerteDMSErrorCell";
import type { ImportOmitOrNull } from "~/messkoffer/typesAndSchemas/ImportOmitOrNull";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";
import { cellContent } from "~/messkoffer/utils/cellContent";

export function WithoutNullwerteDMSErrorRow({
  rowIndex,
  row,
}: {
  rowIndex: number;
  row: MesskofferImportData;
}) {
  const { ignoredErrorRows, updateIgnoredErrorRows } =
    useMesskofferDataTableStore();
  const toBeIgnored: ImportOmitOrNull = ignoredErrorRows[rowIndex] ?? null;

  const rowNumber = rowIndex + 1;
  const color = toBeIgnored === "OMIT" ? "bg-gray-100" : "bg-yellow-100";

  return (
    <TableRow>
      <TableCell className={`text-center border border-border ${color}`}>
        {rowNumber}
      </TableCell>
      <WithoutNullwerteDMSErrorCell
        color={color}
        onToBeIgnoredChanged={(newBool) =>
          updateIgnoredErrorRows(rowIndex, newBool ? "OMIT" : null)
        }
        toBeIgnored={toBeIgnored}
      />
      {keysAndHeadersOfMesskofferImportDataSchema.map(([key, _]) => (
        <TableCell
          key={key}
          className={`text-center border border-border ${color}`}
        >
          {cellContent(row, key as keyof MesskofferImportData)}
        </TableCell>
      ))}
    </TableRow>
  );
}
