import _ from "lodash";

interface ParamsGrenzwertUeberschritten {
  min?: number | null;
  max?: number | null;
  kriteriumPressung?: number | null;
  kriteriumZerrung?: number | null;
}

export function grenzwertUeberschritten({
  min,
  max,
  kriteriumPressung,
  kriteriumZerrung,
}: ParamsGrenzwertUeberschritten): boolean {
  // migrated from MS-Access/VBA function from 2003

  if (
    _.isNil(min) ||
    _.isNil(max) ||
    _.isNil(kriteriumPressung) ||
    _.isNil(kriteriumZerrung)
  ) {
    return false;
  }

  const mittlereLaengsdehnung = (min + max) / 2;

  const nichtUeberschritten =
    mittlereLaengsdehnung >= 0.9 * kriteriumPressung &&
    mittlereLaengsdehnung <= 0.9 * kriteriumZerrung;

  return !nichtUeberschritten;
}
