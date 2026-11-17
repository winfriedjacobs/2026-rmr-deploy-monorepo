export interface NullwerteDistanzOriginal {
    Messstelle: string;
    Datum: Date;
    "zul Delta Minus"?: number;
    "zul Delta Plus"?: number;
    Distanzmessung: number;
    Bemerkungen?: string | null;
    Kilometer: number;
}
export interface NullwerteDistanz {
    Messstelle: string;
    Datum: string;
    "zul Delta Minus": string;
    "zul Delta Plus": string;
    Distanzmessung: string;
    Bemerkungen: string;
    Kilometer: string;
}
