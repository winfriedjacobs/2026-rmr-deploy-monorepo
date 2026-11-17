import type { ProtokollDMS } from "@packages/shared/db/interfaces/protokollDMS";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export type MesskofferImportIssue = {
  key: string;
  rawValue: string;
  message: string;
  description: string;
};

export type MesskofferImportError = Partial<
  Record<keyof MesskofferImportData, MesskofferImportIssue>
>;

export type WithoutNullwerteDMSError = {
  messstelleWithoutNullwerteDMS: number;
};

export type IdenticalMessstelleUndDatumError = {
  identicalMessstellenAndMessdatumUhrzeit: ProtokollDMS;
};

export type MesskofferError =
  | MesskofferImportError
  | WithoutNullwerteDMSError
  | IdenticalMessstelleUndDatumError;

export function errorIsIdenticalMessstelleUndDatumError(
  error: MesskofferError,
): boolean {
  // test whether error is a IdenticalMessstelleUndDatumError
  return "identicalMessstellenAndMessdatumUhrzeit" in error;
}

export function errorIsWithoutNullwerteDMSError(
  error: MesskofferError,
): boolean {
  // test whether error is a WithoutNullwerteDMSError
  return "messstelleWithoutNullwerteDMS" in error;
}

export function errorIsImportError(error: MesskofferError): boolean {
  // test whether error is a MesskofferImportError
  // process of elimination (Ausschlussverfahren)
  if (
    errorIsWithoutNullwerteDMSError(error) ||
    errorIsIdenticalMessstelleUndDatumError(error)
  ) {
    return false;
  }

  return true;
}
