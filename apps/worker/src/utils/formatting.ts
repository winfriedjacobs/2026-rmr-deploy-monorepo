export function germanNumberString(
  num: number | string | null,
  minDigits: number = 0,
): string {
  const formatterForGermanNumbers =
    minDigits === 0
      ? new Intl.NumberFormat("de-DE")
      : new Intl.NumberFormat("de-DE", {
          minimumFractionDigits: minDigits,
          // maximumFractionDigits: minDigits, // Optional: Falls du exakt 'minDigits' Stellen willst
        });

  if (num === null) return "";
  if (typeof num === "number") {
    return formatterForGermanNumbers.format(num);
  } else {
    const num2 = parseFloat(num);
    return formatterForGermanNumbers.format(num2);
  }

  // todo: see https://grok.com/c/899ae89c-6b75-4577-8ebf-8cbee6f20c22?rid=c16d477d-7ff1-4ea5-ba76-c3e1ae735f45
  //       for fixed decimal places
}

export function makeNumberStringWithPromille(numberOrNull: number | null) {
  if (numberOrNull === null) {
    return "";
  }
  return `${germanNumberString(numberOrNull)} ‰`;
}
