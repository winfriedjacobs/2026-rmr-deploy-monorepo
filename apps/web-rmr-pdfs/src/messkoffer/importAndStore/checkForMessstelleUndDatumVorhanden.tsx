import type { ProtokollDMS } from "@packages/shared/db/interfaces/protokollDMS";
import _ from "lodash";
import { serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit } from "~/api/messkoffer";
import type {
  IdenticalMessstelleUndDatumError,
  MesskofferError,
} from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export async function checkForMessstelleUndDatumVorhanden(
  rows: MesskofferImportData[],
  errors: (MesskofferError | null | undefined)[],
): Promise<[MesskofferImportData[], (MesskofferError | null | undefined)[]]> {
  const startListe: (MesskofferImportData | null)[] = _.zip(rows, errors).map(
    ([row, error]) => {
      if (_.isNil(error)) {
        return row ?? null; // the linter explicitly wants to exclude an undefined, although here we will never have an undefined
      }
      return null;
    },
  );

  const batches = _.chunk(startListe, 10);

  let dmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit: (ProtokollDMS | null)[] =
    [];
  for (const batch of batches) {
    const batchResult =
      await serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit(
        {
          data: batch,
        },
      );

    dmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit = [
      ...dmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit,
      ...batchResult,
    ];
  }

  const newErrors =
    dmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit.map(
      (val): IdenticalMessstelleUndDatumError | null =>
        _.isNil(val)
          ? null
          : {
              identicalMessstellenAndMessdatumUhrzeit: val,
            },
    );

  // merge the existing errors with the new errors:
  const mergedErrors = _.zip(errors, newErrors).map(
    ([existingError, newError]) =>
      _.isNil(newError) ? existingError : newError,
  );

  // console.log("errors", errors);
  // console.log("newErrors", newErrors);
  // console.log("mergedErrors", mergedErrors);

  return [rows, mergedErrors];
}
