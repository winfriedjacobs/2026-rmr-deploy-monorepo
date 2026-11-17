import { toLocalISOStringWithOffset } from "@apps/web-rmr-pdfs/utils/date";
import dayjs from "dayjs";
import { NOT_AVAILABLE } from "../constants";
import type { BasicProtokollDMSOriginal } from "../db/interfaces/protokollDMSOriginal";
import type { BasicProtokollSDMOriginal } from "../db/interfaces/protokollSDMOriginal";

export function convertDateTimeFieldsOfProtokoll(
  sdmOrDms: BasicProtokollSDMOriginal | BasicProtokollDMSOriginal,
  show_NOT_AVAILABLE: boolean = true,
): {
  Messdatum: string;
  "Mess-Uhrzeit": string;
  messdatumUhrzeitISO: string;
  NullwertMessdatum: string | typeof NOT_AVAILABLE;
} {
  const timestamp = dayjs(sdmOrDms.MessdatumUhrzeit);

  const Messdatum = timestamp.isValid()
    ? timestamp.format("DD.MM.YYYY")
    : show_NOT_AVAILABLE
      ? NOT_AVAILABLE
      : "";
  const MessUhrzeit = timestamp.isValid()
    ? timestamp.format("HH:mm:ss") // WAS "HH:mm" // NOT "HH:mm:ss"
    : show_NOT_AVAILABLE
      ? NOT_AVAILABLE
      : "";
  const messdatumUhrzeitISO = timestamp.isValid()
    ? toLocalISOStringWithOffset(sdmOrDms.MessdatumUhrzeit) // == timestamp.format("YYYY-MM-DDTHH:mm:ss")
    : show_NOT_AVAILABLE
      ? NOT_AVAILABLE
      : "";

  const nullwertMessdatumConverted = dayjs(sdmOrDms.NullwertMessdatum);
  const NullwertMessdatum = nullwertMessdatumConverted.isValid()
    ? nullwertMessdatumConverted.format("DD.MM.YYYY")
    : show_NOT_AVAILABLE
      ? NOT_AVAILABLE
      : "";

  return {
    Messdatum,
    "Mess-Uhrzeit": MessUhrzeit,
    NullwertMessdatum,
    messdatumUhrzeitISO,
  };
}

export const convertTimestampToLocalForUI = (
  isoTimestamp: Date,
  withComma: boolean = true,
): string => {
  const dayjsTimestamp = dayjs(isoTimestamp);
  const template = withComma ? "DD.MM.YYYY, HH:mm:ss" : "DD.MM.YYYY HH:mm:ss";
  const result = dayjsTimestamp.isValid()
    ? dayjsTimestamp.format(template) // note the comma between date and time, which is important for the formatting in the UI
    : NOT_AVAILABLE;

  // -- old version with a comma between date and time:
  // const resultOld = isoTimestamp.toLocaleDateString("de-DE", {
  //   day: "2-digit",
  //   month: "2-digit",
  //   year: "numeric",
  //   hour: "2-digit",
  //   minute: "2-digit",
  //   second: "2-digit",
  // });

  return result;
};

export const convertTimestampToLocalDay = (isoTimestamp: Date): string => {
  const dayjsTimestamp = dayjs(isoTimestamp);
  const result = dayjsTimestamp.isValid()
    ? dayjsTimestamp.format("DD.MM.YYYY")
    : NOT_AVAILABLE;

  return result;
};

export interface DateValueParams {
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  year?: number;
}

function getMaxDaysInMonth(month: number, year?: number): number {
  switch (month) {
    case 2: // February
      if (year !== undefined && Number.isInteger(year)) {
        const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
        return isLeap ? 29 : 28;
      }
      return 29;

    case 4: // April
    case 6: // June
    case 9: // September
    case 11: // November
      return 30;

    default: // January, March, May, July, August, October, December
      return 31;
  }
}

/**
 * Validates individual date and time components to ensure they represent a real calendar date and time.
 * Prevents silent rollover bugs and guarantees that the values are within permissible ranges.
 */
function paramsAreValidDateValues({
  // todo: include year to test for leap year
  month,
  day,
  hour,
  minute,
  second,
  year,
}: DateValueParams): boolean {
  if (
    !Number.isFinite(month) ||
    !Number.isFinite(day) ||
    !Number.isFinite(hour) ||
    !Number.isFinite(minute) ||
    !Number.isFinite(second)
  ) {
    return false;
  }

  if (
    year !== undefined &&
    (!Number.isFinite(year) || !Number.isInteger(year) || year < 0)
  ) {
    return false;
  }

  // Month must be 1-indexed (1 to 12) and an integer
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return false;
  }

  // Hour must be within [0, 23]
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
    return false;
  }

  // Minute must be within [0, 59]
  if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
    return false;
  }

  // Second must be >= 0 and < 60 (supports fractional seconds)
  if (second < 0 || second >= 60) {
    return false;
  }

  // Day must be at least 1 and an integer
  if (!Number.isInteger(day) || day < 1) {
    return false;
  }

  // Determine maximum allowable days for the specified month
  const maxDays = getMaxDaysInMonth(month, year);
  if (day > maxDays) {
    return false;
  }

  return true;
}

export default paramsAreValidDateValues;

function isValidDate(date: Date): boolean {
  return date instanceof Date && !Number.isNaN(date.getTime());
}

export function makeDateFromYearMonthDayHourMinuteSecond({
  year,
  month,
  day,
  hour,
  minute,
  second,
}: {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}): [Date, boolean] {
  // Overflows occur when, for example, the number of minutes exceeds 60;
  // in that case, the excess is carried over to the hours (or days).
  // paramsAreValidDateValues prevents these rollovers.

  let date: Date;
  const paramsAreValid: boolean = paramsAreValidDateValues({
    year,
    month,
    day,
    hour,
    minute,
    second,
  });

  if (!paramsAreValid) {
    date = new Date("invalid-date-string");
  } else {
    date = new Date(
      year,
      month - 1,
      day,
      hour,
      minute,
      Math.floor(second),
      (second % 1) * 1000,
    );
    // date can still be not valid... (see test below)
  }
  const isValid = isValidDate(date);
  return [date, isValid];
}
