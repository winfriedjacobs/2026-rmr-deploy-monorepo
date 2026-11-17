import { NOT_AVAILABLE } from "@packages/shared/constants";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";

// Create a formatter for Germany (de-DE)
const germanFormatterWithThousandsGrouping = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 3,
  useGrouping: true,
});

const germanFormatterWithoutThousandsGrouping = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 3,
  useGrouping: false,
});

interface conversionOptions {
  noGrouping?: boolean; // default (when left empty): falsy
}

export function convertToStringOrEmptyString(
  val: number | string | null | undefined,
  options: conversionOptions = {},
): string {
  if (typeof val === "string") {
    return val;
  }
  if (typeof val === "number") {
    const formatter = options.noGrouping
      ? germanFormatterWithoutThousandsGrouping
      : germanFormatterWithThousandsGrouping;
    // return val.toString();
    return formatter.format(val);
  }
  if (val === null || val === undefined) {
    return "";
  }
  // throw new Error(`Unexpected type of value: ${typeof val}`);
  // we do not expect any other type:

  return "";
}

export function convertToStringOrNotAvailable(
  val: number | string | null | undefined,
  options: conversionOptions = {},
): string {
  // TODO: unit test
  if (typeof val === "string") {
    return val;
  }
  if (typeof val === "number") {
    const formatter = options.noGrouping
      ? germanFormatterWithoutThousandsGrouping
      : germanFormatterWithThousandsGrouping;

    // return val.toString();
    return formatter.format(val);
  }
  return NOT_AVAILABLE;
}

export function convertGrad(
  original: Quadrupel<number | null>, // simple integers or nulls
): Quadrupel<string> {
  return original.map((item) =>
    convertToStringOrEmptyString(item, { noGrouping: true }),
  ) as Quadrupel<string>;
}

export function convertPersonalNrToString(
  val: number | string | null | undefined,
  show_NOT_AVAILABLE: boolean = false,
): string {
  const options = { noGrouping: true };
  return show_NOT_AVAILABLE
    ? convertToStringOrNotAvailable(val, options)
    : convertToStringOrEmptyString(val, options);
}
