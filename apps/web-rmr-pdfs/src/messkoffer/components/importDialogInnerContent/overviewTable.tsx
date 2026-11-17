import { Table, TableCell, TableRow } from "~/components/ui/table";
import type { ImportableState, ImportRow } from "~/messkoffer/importToDb/types";

export function OverviewTable({
  reduced,
}: {
  reduced: Record<ImportableState, ImportRow[]>;
}) {
  return (
    <Table>
      <TableRow>
        <TableCell>
          <div className="w-6 h-3 bg-white border border-gray-400 shrink-0" />
          <div className="w-6 h-3 bg-green-200  shrink-0" />
        </TableCell>
        <TableCell>Importierbare Zeilen:</TableCell>
        <TableCell>{reduced.IMPORTABLE?.length ?? 0} Zeilen</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <div className="w-6 h-6 bg-green-200 rounded shrink-0" />
        </TableCell>
        <TableCell>
          Importierbare Zeilen, die vorhandene Werte <br />
          in der Datenbank ersetzen:
        </TableCell>
        <TableCell>{reduced.IMPORTABLE_REPLACE?.length ?? 0} Zeilen</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <div className="w-6 h-6 bg-gray-300 rounded shrink-0" />
        </TableCell>
        <TableCell>Zeilen die beim Import ausgelassen werden:</TableCell>
        <TableCell>{reduced.OMITTED?.length ?? 0} Zeilen</TableCell>
      </TableRow>
    </Table>
  );
}
