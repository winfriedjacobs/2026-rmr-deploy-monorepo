import _ from "lodash";

export function convertStringOrNumberOrDateToString(
  dateOrString: string | number | Date | null | undefined,
): string {
  if (!dateOrString) {
    return "";
  } else if (_.isString(dateOrString)) {
    return dateOrString;
  } else if (_.isNumber(dateOrString)) {
    return `${dateOrString}`;
  } else if (_.isDate(dateOrString)) {
    return dateOrString.toLocaleString();
  } else {
    return "---";
  }
}
