import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import "dayjs/locale/de";

dayjs.extend(customParseFormat);
dayjs.locale("de");

export interface IsoDateOptions {
  withMilliseconds?: boolean;
  withTimezone?: boolean;
}

/**
 * Converts a given date to an ISO string format with optional milliseconds and timezone offset.
 *
 * If option.withTimezone is false, the result is a local ISO string without timezone offset.
 *
 * @param {Date|string} [date=new Date()] - The date to be formatted. Accepts a Date object or an ISO string.
 * @param {Object} [options={ withMilliseconds: false, withTimezone: false }] - Formatting options for the output string.
 * @param {boolean} [options.withMilliseconds=false] - Determines whether milliseconds should be included in the output.
 * @param {boolean} [options.withTimezone=true] - Determines whether the timezone offset should be included in the output.
 * @return {string} The formatted ISO string representing the date, adjusted based on the specified options.
 */
export function toLocalISOStringWithOffset(
  date: Date | string | null = new Date(),
  options: IsoDateOptions = { withMilliseconds: false, withTimezone: false },
): string {
  const { withMilliseconds = false, withTimezone = true } = options;
  const postfix = withTimezone ? "Z" : "";
  const formatString = withMilliseconds
    ? `YYYY-MM-DDTHH:mm:ss.SSS${postfix}`
    : `YYYY-MM-DDTHH:mm:ss${postfix}`;

  return dayjs(date).format(formatString);
}

export function fromLocalISOStringWithOffset(
  localIsoString: string,
  options: IsoDateOptions = { withMilliseconds: false, withTimezone: false },
): Date {
  const { withMilliseconds = false, withTimezone = true } = options;
  const postfix = withTimezone ? "Z" : "";
  const formatString = withMilliseconds
    ? `YYYY-MM-DDTHH:mm:ss.SSS${postfix}`
    : `YYYY-MM-DDTHH:mm:ss${postfix}`;
  return dayjs(localIsoString, formatString).toDate();
}

export function toLocalDateString(date: Date | string): string {
  // respects the locale time because of `dayjs.locale("de");` above
  return dayjs(date).format("YYYY-MM-DD");
}

export function dayDateFormatForUI(date: Date | null | undefined) {
  const DATE_FORMAT = "DD.MM.YYYY";

  if (!date) {
    return "";
  }
  return dayjs(date).locale("de").format(DATE_FORMAT);
}

// TODO: remove
// export {toSQLiteString} from "@packages/shared/common/utils/formatDate";
