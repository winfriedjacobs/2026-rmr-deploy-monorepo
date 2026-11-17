import type { NOT_AVAILABLE } from "../../constants.ts";
import type { Quadrupel } from "./basicTypes.ts";
export type TLaengsdehnung = Quadrupel<string>;
export type TLaengsdehnungWithNulls = Quadrupel<null>;
export type TUmfangsdehnung = [string, null, null, string];
export type TUmfangsdehnungWithNulls = Quadrupel<null>;
/**
 * ProtokollDMS clones from ProtokollDMSOriginal, but:
 *   - adds some additional fields
 *   - removes MessdatumUhrzeit
 *   - converts all number fields and null values to strings
 *   - convert all "dehnung" field, which come as quadrupels or pairs, to TLaengsdehnung or TUmfangsdehnung types
 */
export interface ProtokollDMS {
    Messstelle: string;
    Messdatum: string;
    "Mess-Uhrzeit": string;
    messdatumUhrzeitISO?: string;
    PersonalNr: string;
    Wetter?: string;
    Temperatur: string;
    Leitungsdruck: string;
    Bemerkungen?: string;
    Laengsdehnung: TLaengsdehnung;
    Umfangsdehnung: TUmfangsdehnung;
    IsowertLaengsdehnung: TLaengsdehnung;
    IsowertUmfangsdehnung: TUmfangsdehnung;
    NullwertMessdatum: string | typeof NOT_AVAILABLE;
    "Mess-Anlass": string;
    KriteriumPressung: string | null;
    KriteriumZerrung: string | null;
    Grad: Quadrupel<string>;
    NullwertLaengsdehnung: TLaengsdehnung | TLaengsdehnungWithNulls;
    NullwertUmfangsdehnung: TUmfangsdehnung | TUmfangsdehnungWithNulls;
    NullwertBemerkungen: string | null;
    Berechnet_Alt_MaximaleLaengsdehnung: string | null;
    Berechnet_Alt_Maximalwert: string | null;
    Berechnet_Alt_Minimalwert: string | null;
    Berechnet_Alt_Delta: string | null;
    Berechnet_Alt_Plausibilität: string | null;
}
export type ProtokollDMSForProtocol = ProtokollDMS & {
    laengsdehnung_promille: string;
    biegeanteil_promille: string;
    plausibilität: string;
};
