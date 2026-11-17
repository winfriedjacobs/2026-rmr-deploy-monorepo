export interface MesswerteDistanzOriginal {
    Messstelle: string;
    Datum: Date;
    Distanzmessung: number;
    Bemerkungen?: string | null;
    Kilometer: number;
    Weg: string;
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
export type MesswerteDistanzForReport = Pick<MesswerteDistanz, "Messstelle" | "Datum" | "Distanzmessung" | "Bemerkungen" | "Kilometer"> & {
    Weg: string;
    zulDeltaMinusMm: string;
    zulDeltaPlusMm: string;
    nullwertDistanzMessungM: string;
    vorhandenesDeltaMmm: string;
};
