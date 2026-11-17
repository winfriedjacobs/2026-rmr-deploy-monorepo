import { TableBody } from "~/components/ui/table";
import { ErrorRow } from "~/messkoffer/components/messkofferDataTable/ErrorRow";
import { MesskofferDataTableRow } from "~/messkoffer/components/messkofferDataTable/MesskofferDataTableRow";
import { useMesskofferDataTableStore } from "~/messkoffer/components/messkofferDataTable/store/store";

export function MesskofferDataTableBody() {
  const {
    rows,
    errors,
    fixedErrorRows,
    // ignoredErrorRows,
    // setRows,
    // setErrors,
    // updateIgnoredErrorRows,
    // onRequestRowUpdate,
  } = useMesskofferDataTableStore();

  return (
    <TableBody>
      {rows.map((row, rowIndex) => {
        const errorOrNull = errors[rowIndex] ?? null;
        return errorOrNull ? (
          <ErrorRow
            key={rowIndex}
            error={errorOrNull}
            row={row}
            rowIndex={rowIndex}
          />
        ) : (
          <MesskofferDataTableRow
            key={rowIndex}
            row={row}
            rowIndex={rowIndex}
            isFixed={fixedErrorRows[rowIndex] ?? false}
          />
        );
      })}
    </TableBody>
  );
}

// toBeIgnored={ignoredErrorRows[rowIndex] ?? false}
