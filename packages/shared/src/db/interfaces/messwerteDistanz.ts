export interface MesswerteDistanzOriginal {
  Messstelle: string;
  Datum: Date; // was: Timestamp
  Distanzmessung: number;
  Bemerkungen?: string | null;
  // the following coming from the "Strecken..." table
  Kilometer: number;
  Weg: string;
  // the following coming from the "Nullwerte" table
  NullwertDatum?: Date | null;
  zulDeltaMinusMm?: number | null;
  zulDeltaPlusMm?: number | null;
  nullwertDistanzMessungM: number;
}

export interface MesswerteDistanz {
  Messstelle: string;
  Datum: string;
  Distanzmessung: string;
  Bemerkungen: string;
  Kilometer: string;
}

export type MesswerteDistanzForReport = Pick<
  MesswerteDistanz,
  "Messstelle" | "Datum" | "Distanzmessung" | "Bemerkungen" | "Kilometer"
> & {
  Weg: string;
  zulDeltaMinusMm: string; // was: number;
  zulDeltaPlusMm: string; // was: number;
  nullwertDistanzMessungM: string; // was: number;
  vorhandenesDeltaMmm: string; // was: number;
};
