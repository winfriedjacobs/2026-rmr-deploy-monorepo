import { TableCell, TableRow } from "~/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import { ImportOkStatusBadge } from "~/messkoffer/components/atoms/importOkStatusBadge";
import { keysAndHeadersOfMesskofferImportDataSchema } from "~/messkoffer/components/messkofferDataTable/constants";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";
import { cellContent } from "~/messkoffer/utils/cellContent";

export function MesskofferDataTableRow({
  row,
  rowIndex,
  isFixed,
}: {
  row: MesskofferImportData;
  rowIndex: number;
  isFixed: boolean;
}) {
  const rowNumber = rowIndex + 1;
  const classNameForTableCells = `text-center border border-border${isFixed ? " bg-green-100" : ""}`;
  return (
    <TableRow>
      <TableCell className={classNameForTableCells}>{rowNumber}</TableCell>
      <TableCell className={classNameForTableCells}>
        {isFixed ? (
          <Tooltip>
            <TooltipTrigger>
              <ImportOkStatusBadge>Korrigiert</ImportOkStatusBadge>
            </TooltipTrigger>
            <TooltipContent alignOffset={50}>
              Import-Fehler wurde korrigiert
            </TooltipContent>
          </Tooltip>
        ) : (
          <ImportOkStatusBadge>Import möglich</ImportOkStatusBadge>
        )}
      </TableCell>
      {keysAndHeadersOfMesskofferImportDataSchema.map(([key, _]) => (
        <TableCell key={key} className={classNameForTableCells}>
          {cellContent(row, key as keyof MesskofferImportData)}
        </TableCell>
      ))}
    </TableRow>
  );
}
