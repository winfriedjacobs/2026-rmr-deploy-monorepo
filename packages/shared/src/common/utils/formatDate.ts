import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import "dayjs/locale/de";

dayjs.extend(customParseFormat);
dayjs.locale("de");

export function convertDateToFormattedString(
  aDate: Date | string | null | undefined,
  default_: string = "",
  onlyDate: boolean = false,
  withSeconds: boolean = false,
): string {
  let result = default_;
  if (aDate) {
    const datumRaw = dayjs(aDate);
    if (datumRaw.isValid()) {
      const formatString = onlyDate
        ? "DD.MM.YYYY"
        : withSeconds
          ? "DD.MM.YYYY HH:mm:ss"
          : "DD.MM.YYYY HH:mm";
      result = datumRaw.format(formatString);
    }
  }
  return result;
}

export function toSQLiteString(date: Date | string = new Date()): string {
  const formatString = "YYYY-MM-DD HH:mm:ss";
  return dayjs(date).format(formatString);
}
