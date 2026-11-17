import { TableCell, TableRow } from "~/components/ui/table";
import { keysAndHeadersOfMesskofferImportDataSchema } from "~/messkoffer/components/messkofferDataTable/constants";
import { IdenticalMessstelleUndDatumErrorCell } from "~/messkoffer/components/messkofferDataTable/IdenticalMessstelleUndDatumErrorRow/IdenticalMessstelleUndDatumErrorCell";
import { useMesskofferDataTableStore } from "~/messkoffer/components/messkofferDataTable/store/store";
import type { IdenticalMessstelleUndDatumError } from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";
import { cellContent } from "~/messkoffer/utils/cellContent";

export function IdenticalMessstelleUndDatumErrorRow({
  rowIndex,
  row,
  error,
}: {
  rowIndex: number;
  row: MesskofferImportData;
  error: IdenticalMessstelleUndDatumError;
}) {
  const { ignoredErrorRows, updateIgnoredErrorRows } =
    useMesskofferDataTableStore();
  const toBeIgnored = ignoredErrorRows[rowIndex] ?? null;

  const rowNumber = rowIndex + 1;
  const color =
    toBeIgnored === "OMIT"
      ? "bg-gray-100"
      : toBeIgnored === "IMPORT"
        ? "bg-green-100"
        : "bg-violet-100";

  return (
    <TableRow>
      <TableCell className={`text-center border border-border ${color}`}>
        {rowNumber}
      </TableCell>
      <IdenticalMessstelleUndDatumErrorCell
        color={color}
        importData={row}
        error={error}
        onToBeIgnoredChanged={(newValue) =>
          updateIgnoredErrorRows(rowIndex, newValue)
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
