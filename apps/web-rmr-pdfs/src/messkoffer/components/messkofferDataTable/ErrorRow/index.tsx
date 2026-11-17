import { IdenticalMessstelleUndDatumErrorRow } from "~/messkoffer/components/messkofferDataTable/IdenticalMessstelleUndDatumErrorRow";
import { ImportErrorRow } from "~/messkoffer/components/messkofferDataTable/ImportErrorRow";
import { WithoutNullwerteDMSErrorRow } from "~/messkoffer/components/messkofferDataTable/WithoutNullwerteDMSErrorRow";
import {
  errorIsIdenticalMessstelleUndDatumError,
  errorIsImportError,
  errorIsWithoutNullwerteDMSError,
  type IdenticalMessstelleUndDatumError,
  type MesskofferError,
  type MesskofferImportError,
} from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export function ErrorRow({
  row: originalRow,
  rowIndex,
  error,
}: {
  row: MesskofferImportData;
  rowIndex: number;
  error: MesskofferError;
}) {
  if (errorIsWithoutNullwerteDMSError(error)) {
    return (
      <WithoutNullwerteDMSErrorRow
        key={rowIndex}
        row={originalRow}
        rowIndex={rowIndex}
      />
    );
  } else if (errorIsIdenticalMessstelleUndDatumError(error)) {
    return (
      <IdenticalMessstelleUndDatumErrorRow
        key={rowIndex}
        row={originalRow}
        rowIndex={rowIndex}
        error={error as IdenticalMessstelleUndDatumError}
      />
    );
  } else if (errorIsImportError(error)) {
    return (
      <ImportErrorRow
        key={rowIndex}
        row={originalRow}
        rowIndex={rowIndex}
        error={error as MesskofferImportError}
      />
    );
  } else {
    // should not happen
    return null; // drops this row, at least it shows a functioning UI
  }
}
