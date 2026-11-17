import { makeDateFromYearMonthDayHourMinuteSecond } from "@packages/shared/common/convert";
import type {
  MesskofferCsvRow,
  MesskofferRawData,
} from "~/messkoffer/importAndStore/types";
import type { MesskofferImportError } from "~/messkoffer/typesAndSchemas/messkofferErrors";
import {
  BASIC_DATEIMPORT_FIELDS,
  type MesskofferImportData,
  MesskofferImportDataSchema,
} from "~/messkoffer/typesAndSchemas/messkofferImportData";

function createEmptyMesskofferCsvRow(): MesskofferCsvRow {
  return new Array(22).fill("") as MesskofferCsvRow;
}

function createEmptyMesskofferRawData(): MesskofferRawData {
  return convertArrayOfStringsToRawDataObject(createEmptyMesskofferCsvRow());
}

function convertArrayOfStringsToRawDataObject(
  messkofferCsvRow: MesskofferCsvRow,
): MesskofferRawData {
  return {
    intern1: messkofferCsvRow[0],
    intern2: messkofferCsvRow[1],
    Messstelle: messkofferCsvRow[2],
    tagUndMonat: messkofferCsvRow[3],
    jahr: messkofferCsvRow[4],
    stundeUndMinute: messkofferCsvRow[5],
    sekunde: messkofferCsvRow[6],

    PersonalNr: messkofferCsvRow[7],

    Laengsdehnung1: messkofferCsvRow[8],

    // Achtung, geänderte Reihenfolge! (siehe auch unten)
    Laengsdehnung2: messkofferCsvRow[10],
    Laengsdehnung3: messkofferCsvRow[11],
    Laengsdehnung4: messkofferCsvRow[12],

    Umfangsdehnung1: messkofferCsvRow[9], // Achtung, geänderte Reihenfolge!
    Umfangsdehnung4: messkofferCsvRow[13],

    IsowertLaengsdehnung1: messkofferCsvRow[14],
    IsowertLaengsdehnung2: messkofferCsvRow[15],
    IsowertLaengsdehnung3: messkofferCsvRow[16],
    IsowertLaengsdehnung4: messkofferCsvRow[17],

    IsowertUmfangsdehnung1: messkofferCsvRow[18],
    IsowertUmfangsdehnung4: messkofferCsvRow[19],

    Feuchte: messkofferCsvRow[20],
    Temperatur: messkofferCsvRow[21],
  };
}

export function parseRawRecord(
  rawData: MesskofferRawData,
): [MesskofferImportData, MesskofferImportError] {
  const unvalidatedData = {
    intern1: rawData.intern1,
    intern2: Number.parseInt(rawData.intern2, 10),
    Messstelle: Number.parseInt(rawData.Messstelle, 10),
    tagUndMonat: Number.parseInt(rawData.tagUndMonat, 10),
    jahr: Number.parseInt(rawData.jahr, 10),
    stundeUndMinute: Number.parseInt(rawData.stundeUndMinute, 10),
    sekunde: Number.parseFloat(rawData.sekunde),

    PersonalNr: Number.parseInt(rawData.PersonalNr, 10),

    Laengsdehnung1: Number.parseFloat(rawData.Laengsdehnung1),
    Laengsdehnung2: Number.parseFloat(rawData.Laengsdehnung2),
    Laengsdehnung3: Number.parseFloat(rawData.Laengsdehnung3),
    Laengsdehnung4: Number.parseFloat(rawData.Laengsdehnung4),

    Umfangsdehnung1: Number.parseFloat(rawData.Umfangsdehnung1),
    Umfangsdehnung4: Number.parseFloat(rawData.Umfangsdehnung4),

    IsowertLaengsdehnung1: Number.parseFloat(rawData.IsowertLaengsdehnung1),
    IsowertLaengsdehnung2: Number.parseFloat(rawData.IsowertLaengsdehnung2),
    IsowertLaengsdehnung3: Number.parseFloat(rawData.IsowertLaengsdehnung3),
    IsowertLaengsdehnung4: Number.parseFloat(rawData.IsowertLaengsdehnung4),

    IsowertUmfangsdehnung1: Number.parseFloat(rawData.IsowertUmfangsdehnung1),
    IsowertUmfangsdehnung4: Number.parseFloat(rawData.IsowertUmfangsdehnung4),

    Feuchte: Number.parseFloat(rawData.Feuchte),
    Temperatur: Number.parseFloat(rawData.Temperatur),
  };

  const parseResult = MesskofferImportDataSchema.safeParse(unvalidatedData);
  let data: MesskofferImportData;
  const error: MesskofferImportError = {} as MesskofferImportError;
  if (parseResult.success) {
    data = parseResult.data;
  } else {
    data = unvalidatedData;
    const zodError = parseResult.error;

    (zodError.issues ?? []).forEach((zodIssue) => {
      const issueKey: string | number = zodIssue.path[0];
      if (typeof issueKey !== "string") {
        throw new Error(`Unexpected error key type: ${typeof issueKey}`);
      }
      const rawValue: string = rawData[issueKey as keyof MesskofferRawData];
      error[issueKey as keyof MesskofferRawData] = {
        key: issueKey,
        rawValue,
        message: zodIssue.message,
        description: "description:...",
      };
    });
  }
  data.MessdatumUhrzeit = addMessdatumUhrzeit(data, error); // can result in `undefined`

  return [data, error];
}

export function parsePartialRawRecord(rawData: Partial<MesskofferRawData>) {
  const originalKeys = Object.keys(rawData) as (keyof MesskofferRawData)[];
  const completeRawData: MesskofferRawData = {
    // take an empty createEmptyMesskofferRawData and overwrite it with rawData
    ...createEmptyMesskofferRawData(),
    ...rawData,
  };

  const [data, error] = parseRawRecord(completeRawData);

  const partialData: Partial<MesskofferImportData> = {};
  const partialError: Partial<MesskofferImportError> = {};

  originalKeys.forEach((key) => {
    if (data[key] !== undefined) {
      // the following type casting just fixes the type error message by the IDE linter
      (partialData as Record<keyof MesskofferImportData, unknown>)[key] =
        data[key];
    }
    if (error[key] !== undefined) {
      partialError[key] = error[key];
    }
  });

  return [partialData, partialError];
}

/*
function parseRawRecordSafe(rawValues: string[]): MesskofferImportData {
  return MesskofferImportDataSchema.parse({
    intern1: parseStringSafe(rawValues[0], ""),
    intern2: parseIntSafe(rawValues[1], 0),
    Messstelle: parseIntSafe(rawValues[2], 0),
    tagUndMonat: parseIntSafe(rawValues[3], 0),
    jahr: parseIntSafe(rawValues[4], 0),
    stundeUndMinute: parseIntSafe(rawValues[5], 0),
    sekunde: parseFloatSafe(rawValues[6], 0),

    PersonalNr: parseIntSafe(rawValues[7], 0),

    Laengsdehnung1: parseFloatSafe(rawValues[8], 0),
    Laengsdehnung2: parseFloatSafe(rawValues[9], 0),
    Laengsdehnung3: parseFloatSafe(rawValues[10], 0),
    Laengsdehnung4: parseFloatSafe(rawValues[11], 0),

    Umfangsdehnung1: parseFloatSafe(rawValues[12], 0),
    Umfangsdehnung4: parseFloatSafe(rawValues[13], 0),

    IsowertLaengsdehnung1: parseFloatSafe(rawValues[14], 0),
    IsowertLaengsdehnung2: parseFloatSafe(rawValues[15], 0),
    IsowertLaengsdehnung3: parseFloatSafe(rawValues[16], 0),
    IsowertLaengsdehnung4: parseFloatSafe(rawValues[17], 0),

    IsowertUmfangsdehnung1: parseFloatSafe(rawValues[18], 0),
    IsowertUmfangsdehnung4: parseFloatSafe(rawValues[19], 0),

    Feuchte: parseFloatSafe(rawValues[20], 0),
    Temperatur: parseFloatSafe(rawValues[21], 0),
  });
}
*/

export function parseFileContent(
  text: string,
): [MesskofferImportData[], MesskofferImportError[]] {
  const parsedRows: MesskofferImportData[] = [];
  const errors: MesskofferImportError[] = [];

  const lines = text.split("\n").filter((line) => line.trim() !== "");

  // Parse each line according to MesskofferImportDataSchema
  lines
    .map((line) => {
      const splitter = ",";
      return line
        .split(splitter)
        .map((cell) => cell.trim()) as MesskofferCsvRow;
    })
    .map(
      convertArrayOfStringsToRawDataObject,
      // Just the strings read from the CSV row.
      // This results in an intermediate state for each row,
      // which is also needed to identify original data for the error description
    )
    .forEach((rawRecord, index) => {
      const [data, error] = parseRawRecord(rawRecord);
      parsedRows[index] = data;
      if (Object.keys(error).length) {
        // otherwise it is an empty error object that is not used
        errors[index] = error;
      }
    });
  return [parsedRows, errors];
}

function addMessdatumUhrzeit(
  data: MesskofferImportData,
  error: MesskofferImportError,
) {
  const issueKeysRelatedToMessdatumUhrzeit = [];
  for (const key in BASIC_DATEIMPORT_FIELDS) {
    if (key in error) {
      issueKeysRelatedToMessdatumUhrzeit.push(key);
    }
  }

  let result: Date | undefined;
  const keyMessdatumUhrzeit = "MessdatumUhrzeit";

  if (issueKeysRelatedToMessdatumUhrzeit.length) {
    error[keyMessdatumUhrzeit] = {
      key: keyMessdatumUhrzeit,
      rawValue: makeRawDataStringForMessdatumUhrzeit(data),
      message: `Fehlerhafte Werte bei: ${issueKeysRelatedToMessdatumUhrzeit.join(", ")}`,
      description: "",
    };
    // result stays undefined;
  } else {
    const { year, month, day, hour, minute, second } =
      extractMessdatumValues(data);

    let isValid: boolean;
    [result, isValid] = makeDateFromYearMonthDayHourMinuteSecond({
      year,
      month,
      day,
      hour,
      minute,
      second,
    });

    if (!isValid) {
      result = undefined;
      error[keyMessdatumUhrzeit] = {
        key: keyMessdatumUhrzeit,
        rawValue: makeRawDataStringForMessdatumUhrzeit(data),
        message: `Fehlerhafte Werte bei: ${issueKeysRelatedToMessdatumUhrzeit.join(", ")}`,
        description: "",
      };
    }
  }

  return result;
}

function makeRawDataStringForMessdatumUhrzeit(
  data: MesskofferImportData,
): string {
  // TODO: remove it and show just "---"
  // should look like this: data.MessdatumUhrzeit?.toLocaleString()
  // or like this: format(dateTime, "dd.MM.yyyy HH:mm:ss"); // cf, another module

  const { year, month, day, hour, minute, second } =
    extractMessdatumValues(data);
  return `${day}.${month}.${year} ${hour}:${minute}:${second}`;
}

function extractMessdatumValues(data: MesskofferImportData) {
  const { jahr: year, sekunde: second } = data;

  const day = Math.trunc(data.tagUndMonat / 100);
  const month = data.tagUndMonat % 100;

  const hour = Math.trunc(data.stundeUndMinute / 100);
  const minute = data.stundeUndMinute % 100;

  return {
    year,
    month,
    day,
    hour,
    minute,
    second,
  };
}
