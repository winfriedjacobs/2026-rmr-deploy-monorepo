// vgl. messstellenSuedBindNames

export function makeBindNamesForArrayOfNumbers(
  arrayOfNumbers: number[],
): string {
  return arrayOfNumbers.map((_, index) => `:${index}`).join(", ");
}
