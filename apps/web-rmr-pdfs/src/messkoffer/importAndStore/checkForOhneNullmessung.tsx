import _ from "lodash";
import { selectMessstellenWithoutNullwerteDMSServerFn } from "~/api/messkoffer";
import type {
  MesskofferError,
  WithoutNullwerteDMSError,
} from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export async function checkForOhneNullmessung(
  parsedRows: MesskofferImportData[],
  errors: (MesskofferError | null | undefined)[],
): Promise<[MesskofferImportData[], (MesskofferError | null | undefined)[]]> {
  const allMessstellenWithoutErrors: number[] = _.zip(parsedRows, errors)
    .filter(([_row, error]) => _.isNil(error))
    .map(([row, _error]) => row?.Messstelle)
    .filter((messstelle) => !_.isNil(messstelle)); // not necessary, but the linter requires it

  const messstellenWithoutNullwerteDMS =
    await selectMessstellenWithoutNullwerteDMSServerFn({
      data: allMessstellenWithoutErrors,
    });

  // For each element in messstellenWithoutNullwerteDMS, we add an error.
  // We do not change `parsedRows`.
  if (messstellenWithoutNullwerteDMS.size) {
    const newErrors = [...errors];
    parsedRows.forEach((row, index) => {
      const { Messstelle } = row;
      if (messstellenWithoutNullwerteDMS.has(Messstelle)) {
        newErrors[index] = {
          messstelleWithoutNullwerteDMS: Messstelle,
        } as WithoutNullwerteDMSError;
      }
    });
    return [parsedRows, newErrors];
  } else {
    return [parsedRows, errors];
  }
}
