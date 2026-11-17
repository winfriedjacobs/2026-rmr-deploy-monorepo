import { useEffect, useState } from "react";
import { TableCell, TableRow } from "~/components/ui/table";
import {
  disabledFieldsInRows,
  keysAndHeadersOfMesskofferImportDataSchema,
} from "~/messkoffer/components/messkofferDataTable/constants";
import { ImportErrorActionCell } from "~/messkoffer/components/messkofferDataTable/ImportErrorRow/importErrorActionCell";
import { ImportErrorContext } from "~/messkoffer/components/messkofferDataTable/ImportErrorRow/importErrorContext";
import { ImportIssueCell } from "~/messkoffer/components/messkofferDataTable/ImportErrorRow/importIssueCell";
import { useMesskofferDataTableStore } from "~/messkoffer/components/messkofferDataTable/store/store";
import { parsePartialRawRecord } from "~/messkoffer/importAndStore/parseMesskofferDateiContent";
import type { ErrorStateOverWritten } from "~/messkoffer/importAndStore/types";
import type { ImportOmitOrNull } from "~/messkoffer/typesAndSchemas/ImportOmitOrNull";
import type {
  MesskofferImportError,
  MesskofferImportIssue,
} from "~/messkoffer/typesAndSchemas/messkofferErrors";
import {
  BASIC_DATEIMPORT_FIELDS,
  type MesskofferImportData,
} from "~/messkoffer/typesAndSchemas/messkofferImportData";

export function ImportErrorRow({
  rowIndex,
  row: originalRow,
  error: originalError,
}: {
  rowIndex: number;
  row: MesskofferImportData;
  error: MesskofferImportError;
}) {
  const { ignoredErrorRows, onRequestRowUpdate, updateIgnoredErrorRows } =
    useMesskofferDataTableStore();
  const toBeIgnored: ImportOmitOrNull = ignoredErrorRows[rowIndex] ?? null;

  // local variables cached here:
  const [row, setRow] = useState<MesskofferImportData>(originalRow);
  const [error, setError] = useState<MesskofferImportError>(originalError);
  const [errorStateOverwritten, setErrorStateOverwritten] =
    useState<ErrorStateOverWritten>({}); // only string and null, NOT number, Date

  useEffect(() => {
    setRow(originalRow);
    setError(originalError);
  }, [originalRow, originalError]);

  const overwriteErrorState = (
    key: keyof ErrorStateOverWritten,
    newValue: string | number | Date | null,
  ) => {
    setErrorStateOverwritten({
      ...errorStateOverwritten,
      [key]: newValue,
    });
  };
  const rowNumber = rowIndex + 1;
  const color = toBeIgnored === "OMIT" ? "bg-gray-100" : "bg-red-100";
  const countIssues = Object.keys(error ?? {}).filter(
    (key) => !BASIC_DATEIMPORT_FIELDS.includes(key),
  ).length;
  return (
    <ImportErrorContext value={{ row, error }}>
      <TableRow>
        <TableCell
          key={rowIndex}
          className={`text-center border border-border ${color}`}
        >
          {rowNumber}
        </TableCell>
        <ImportErrorActionCell
          color={color}
          onToBeIgnoredChanged={(newBoolean) =>
            updateIgnoredErrorRows(rowIndex, newBoolean ? "OMIT" : null)
          }
          toBeIgnored={toBeIgnored === "OMIT"}
          countIssues={countIssues}
          onRequestRowUpdate={async () => {
            const [validatedRow, newError] = validate({
              row,
              error,
              errorStateOverwritten,
            });
            setRow(validatedRow);
            setError(newError);
            if (Object.keys(newError).length === 0) {
              await onRequestRowUpdate?.(validatedRow, rowIndex);
            }
          }}
        />
        {keysAndHeadersOfMesskofferImportDataSchema.map(([key, _]) => {
          const cellContent = row[key as keyof MesskofferImportData];
          const issue: MesskofferImportIssue | undefined =
            error[key as keyof MesskofferImportError];
          return (
            <ImportIssueCell
              key={key}
              cellContent={cellContent}
              issue={issue}
              toBeIgnored={toBeIgnored === "OMIT"}
              onOverrideValueChanged={(val) =>
                overwriteErrorState(key as keyof ErrorStateOverWritten, val)
              }
            />
          );
        })}
      </TableRow>
    </ImportErrorContext>
  );
}

function validate(params: {
  row: MesskofferImportData;
  error: MesskofferImportError;
  errorStateOverwritten: ErrorStateOverWritten;
}): [MesskofferImportData, MesskofferImportError] {
  const { row, error, errorStateOverwritten } = params;
  const [data, errorFromParse] = parsePartialRawRecord(errorStateOverwritten);

  const updatedRow = { ...row, ...data } as MesskofferImportData;

  const mergedError: MesskofferImportError = mergeOldAnNewError({
    oldError: error,
    newError: errorFromParse as MesskofferImportError,
    keysFromParsedState: Object.keys(data) as (keyof MesskofferImportError)[],
  });

  if (isValidDate(errorStateOverwritten.MessdatumUhrzeit)) {
    // update updatedRow and mergedError
    updatedRow.MessdatumUhrzeit = errorStateOverwritten.MessdatumUhrzeit;
    delete mergedError.MessdatumUhrzeit;

    disabledFieldsInRows.forEach((field) => {
      delete updatedRow[field];
      delete mergedError[field];
    });
  }

  return [updatedRow, mergedError];
}

function mergeOldAnNewError({
  oldError,
  newError,
  keysFromParsedState,
}: {
  oldError: MesskofferImportError;
  newError: MesskofferImportError;
  keysFromParsedState: (keyof MesskofferImportError)[];
}): MesskofferImportError {
  const oldErrorCopy = { ...oldError };
  keysFromParsedState.forEach((key) => {
    // because these are the keys of "successfully parsed" data, so the error does not exist anymore
    delete oldErrorCopy[key];
  });
  return { ...oldErrorCopy, ...newError };
}

function isValidDate(
  dateStringOrDate: string | Date | null | undefined,
): boolean {
  if (dateStringOrDate === null || dateStringOrDate === undefined) {
    return false;
  }
  const testDate = new Date(dateStringOrDate);
  return !Number.isNaN(testDate.getTime());
}
