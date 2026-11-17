import type { NOT_AVAILABLE } from "../../constants.ts";
export interface B2_B3_basic<T extends number | string | null> {
    A: T | null;
    B: T | null;
    C: T | null;
    D: T | null;
}
export type B2_B3 = B2_B3_basic<string>;
/**
 * ProtokollSDM clones from ProtokollSDMOriginal, but:
 *   - adds some additional fields
 *   - removes MessdatumUhrzeit
 *   - converts all number fields and null values to strings
 *   - convert all B2 and B3 fields, to B2_B3 records
 */
export interface ProtokollSDM {
    Messstelle: string;
    PersonalNr: string;
    Wetter: string;
    Temperatur: string;
    Bemerkungen: string;
    B3: B2_B3;
    B2: B2_B3;
    NullwertMessdatum: string | typeof NOT_AVAILABLE;
    "Mess-Anlass": string;
    KriteriumPressung: string;
    KriteriumZerrung: string;
    Temperaturvergleichsstab: string;
    PositionAMessmarke: string;
    NullwertB3: B2_B3;
    NullwertB2: B2_B3;
    NullwertBemerkungen: string;
    Berechnet_Alt_MaximaleLaengsdehnung: string;
    Berechnet_Alt_Maximalwert: string;
    Berechnet_Alt_Delta: string;
    Berechnet_Alt_Minimalwert: string;
    Berechnet_Alt_Plausibilität: string;
    Messdatum: string;
    "Mess-Uhrzeit": string;
}
export type ProtokollSDMForProtocol = ProtokollSDM & {
    laengsdehnung_promille: string;
    biegeanteil_promille: string;
    plausibilität: string;
};
