import { NOT_AVAILABLE } from "@packages/shared/constants";

/**
 * Rounds a given number to the specified number of decimal places.
 *
 * @param {number | string} num - The number to be rounded.
 * @param {number} [numberOfDecimals=2] - The number of decimal places to round to. Defaults to 2 if not provided.
 * @return {number} The rounded number.
 */
export function roundToXDecimals(
  num: number | string,
  numberOfDecimals: number = 2,
): number {
  if (typeof num === "undefined" || num === null) {
    return num;
  }
  if (typeof num === "string") {
    num = parseFloat(num);
  }
  const factor = 10 ** numberOfDecimals;
  return Math.round(num * factor) / factor;
}

/**
 * Rounds a given number to the specified number of decimal places and formats it as a string.
 *
 * @param {number} num - The number to be rounded and formatted.
 * @param {number} [numberOfDecimals=2] - The number of decimal places to round to. Defaults to 2.
 * @return {string} The rounded and formatted number as a string.
 */
export function roundAndFormatToXDecimals(
  num: number | string,
  numberOfDecimals: number = 2,
): string {
  return roundToXDecimals(num, numberOfDecimals).toFixed(numberOfDecimals);
}

/**
 * Rounds the given number to the specified number of decimal places or returns 'Not Available' if the value is null or undefined.
 *
 * @param {number} num - The number to be rounded. If null or undefined, the function will return 'Not Available'.
 * @param {number} numberOfDecimals - The number of decimal places to round to.
 * @return {string} The rounded number as a string, or 'Not Available' if the number is null or undefined.
 */
export function roundToXDecimalsOrNotAvailable(
  num: number | string | null | undefined,
  numberOfDecimals: number,
): string {
  if (num === null || num === undefined) {
    return NOT_AVAILABLE;
  }
  if (typeof num === "string") {
    num = parseFloat(num);
  }
  return Number.isNaN(num) ? NOT_AVAILABLE : num.toFixed(numberOfDecimals);
}
