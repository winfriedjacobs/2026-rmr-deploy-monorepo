import _ from "lodash";
import type { MesskofferDataTableState } from "~/messkoffer/components/messkofferDataTable/store/store";
import type { ImportableState, ImportRow } from "~/messkoffer/importToDb/types";
import type { ImportOmitOrNull } from "~/messkoffer/typesAndSchemas/ImportOmitOrNull";
import type { MesskofferError } from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export function importRowIsImportable(importRow: ImportRow): ImportableState {
  if (_.isNil(importRow.error)) {
    return "IMPORTABLE";
  }

  // from here, importRow.error is not nil

  // no need to test for 'fixedImport'

  if (importRow.importOmitOrNull === "IMPORT") {
    return "IMPORTABLE_REPLACE"; // because it comes from a "IsIdenticalMessstelleUndDatumError"
  }

  if (importRow.importOmitOrNull === "OMIT") {
    return "OMITTED";
  }

  return "NOT_IMPORTABLE";
}

export function makeImportRow([row, error, fixedImport, importOmitOrNull]: [
  MesskofferImportData | undefined, // should always be not null and not undefined...
  MesskofferError | null | undefined,
  boolean | undefined,
  ImportOmitOrNull | undefined,
]): ImportRow {
  return {
    row: row ?? null,
    error: error ?? null,
    fixedImport: fixedImport ?? false,
    importOmitOrNull: importOmitOrNull ?? null,
  };
}

export const selectImportRows = (
  state: MesskofferDataTableState,
): [ImportableState, ImportRow][] => {
  return _.zip(
    state.rows,
    state.errors,
    state.fixedErrorRows,
    state.ignoredErrorRows,
  )
    .map(makeImportRow)
    .map((importRow) => [importRowIsImportable(importRow), importRow]);
};
