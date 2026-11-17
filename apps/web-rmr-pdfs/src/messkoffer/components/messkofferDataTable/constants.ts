import {
  type MesskofferImportData,
  MesskofferImportDataSchema,
} from "~/messkoffer/typesAndSchemas/messkofferImportData";

export const disabledFieldsInRows: (keyof MesskofferImportData)[] = [
  "intern1",
  "intern2",
  "jahr",
  "stundeUndMinute",
  "sekunde",
  "tagUndMonat",
  "Feuchte",
  // "Temperatur",
];

export const spaltenNamenVorne = [
  "Messstelle",
  "Messdatum/-Uhrzeit",
  "PersonalNr",
];

export const spaltenLaengsdehnung: [string, number[]] = [
  "Längsdehnung",
  [1, 2, 3, 4],
];

export const spaltenUmfangsdehnung: [string, number[]] = [
  "Umfangsdehnung",
  [1, 4],
];

export const spaltenIsoLaengsdehnung: [string, number[]] = [
  "Iso-Längsdehnung",
  [1, 2, 3, 4],
];

export const spaltenIsoUmfangsdehnung: [string, number[]] = [
  "Iso-Umfangsdehnung",
  [1, 4],
];

export const spaltenNamenHinten = ["Temperatur"];

export const numberOfDataColumns =
  spaltenNamenVorne.length +
  spaltenLaengsdehnung[1].length +
  spaltenUmfangsdehnung[1].length +
  spaltenIsoLaengsdehnung[1].length +
  spaltenIsoUmfangsdehnung[1].length +
  spaltenNamenHinten.length;

export const keysAndHeadersOfMesskofferImportDataSchema: [string, string][] =
  Object.entries(MesskofferImportDataSchema.shape)
    .map(
      ([key, value]) =>
        [key, value._def.description ?? "xx"] as [string, string],
    )
    .filter(
      ([key, _]) => key !== undefined && !disabledFieldsInRows.includes(key),
    );
