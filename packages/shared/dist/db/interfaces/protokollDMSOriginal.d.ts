import type { Kriterium, Timestamp, TLeitungsdruck, TMessstelle } from "./basic.ts";
export interface BasicProtokollDMSOriginal {
    Messstelle: TMessstelle;
    MessdatumUhrzeit: Date | null;
    PersonalNr?: number | null;
    Wetter?: string | null;
    Temperatur: number | null;
    Leitungsdruck: TLeitungsdruck | null;
    Bemerkungen?: string | null;
    Laengsdehnung1: number | null;
    Laengsdehnung2: number | null;
    Laengsdehnung3: number | null;
    Laengsdehnung4: number | null;
    Umfangsdehnung1: number | null;
    Umfangsdehnung4: number | null;
    IsowertLaengsdehnung1: number | null;
    IsowertLaengsdehnung2: number | null;
    IsowertLaengsdehnung3: number | null;
    IsowertLaengsdehnung4: number | null;
    IsowertUmfangsdehnung1: number | null;
    IsowertUmfangsdehnung4: number | null;
    NullwertMessdatum: Timestamp | null;
    "Mess-Anlass"?: string | null;
    KriteriumPressung: Kriterium | null;
    KriteriumZerrung: Kriterium | null;
    Grad1: number | null;
    Grad2: number | null;
    Grad3: number | null;
    Grad4: number | null;
    NullwertLaengsdehnung1: number | null;
    NullwertLaengsdehnung2: number | null;
    NullwertLaengsdehnung3: number | null;
    NullwertLaengsdehnung4: number | null;
    NullwertUmfangsdehnung1: number | null;
    NullwertUmfangsdehnung4: number | null;
    NullwertBemerkungen: string | null;
    Berechnet_Alt_MaximaleLaengsdehnung: number | null;
    Berechnet_Alt_Maximalwert: number | null;
    Berechnet_Alt_Minimalwert: number | null;
    Berechnet_Alt_Delta: number | null;
    Berechnet_Alt_Plausibilität: number | null;
}
export interface ProtokollDMSOriginal extends BasicProtokollDMSOriginal {
    Messdatum?: string | null;
    "Mess-Uhrzeit"?: string | null;
}
export interface ProtokollDMSOriginalWithHashKey extends BasicProtokollDMSOriginal {
    hash_key_of_pdf: string;
}
export declare function createEmptyProtokollDMSOriginal(Messstelle: number): ProtokollDMSOriginal;
