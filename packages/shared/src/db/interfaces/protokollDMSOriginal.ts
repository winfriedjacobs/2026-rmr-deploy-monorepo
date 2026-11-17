import type {
  Kriterium,
  Timestamp,
  TLeitungsdruck,
  TMessstelle,
} from "./basic.ts";

// --- originally extracted from SQLite
// noinspection SpellCheckingInspection
export interface BasicProtokollDMSOriginal {
  Messstelle: TMessstelle;
  MessdatumUhrzeit: Date | null; // was: Timestamp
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
  // PDF_ist_abgespeichert?: number | null;  // TODO
}

export interface ProtokollDMSOriginal extends BasicProtokollDMSOriginal {
  Messdatum?: string | null;
  "Mess-Uhrzeit"?: string | null;
}

export interface ProtokollDMSOriginalWithHashKey
  extends BasicProtokollDMSOriginal {
  hash_key_of_pdf: string;
}

const DEFAULT_GRAD = [45, 135, 225, 315];

export function createEmptyProtokollDMSOriginal(
  Messstelle: number,
): ProtokollDMSOriginal {
  return {
    Messstelle,
    MessdatumUhrzeit: null,
    Temperatur: null,
    Leitungsdruck: null,
    Laengsdehnung1: null,
    Laengsdehnung2: null,
    Laengsdehnung3: null,
    Laengsdehnung4: null,
    Umfangsdehnung1: null,
    Umfangsdehnung4: null,
    IsowertLaengsdehnung1: null,
    IsowertLaengsdehnung2: null,
    IsowertLaengsdehnung3: null,
    IsowertLaengsdehnung4: null,
    IsowertUmfangsdehnung1: null,
    IsowertUmfangsdehnung4: null,

    NullwertMessdatum: null,
    // "Mess-Anlass": "",

    KriteriumPressung: null,
    KriteriumZerrung: null,
    Grad1: DEFAULT_GRAD[0],
    Grad2: DEFAULT_GRAD[1],
    Grad3: DEFAULT_GRAD[2],
    Grad4: DEFAULT_GRAD[3],

    NullwertLaengsdehnung1: null,
    NullwertLaengsdehnung2: null,
    NullwertLaengsdehnung3: null,
    NullwertLaengsdehnung4: null,
    NullwertUmfangsdehnung1: null,
    NullwertUmfangsdehnung4: null,
    NullwertBemerkungen: null,

    Berechnet_Alt_MaximaleLaengsdehnung: null,
    Berechnet_Alt_Maximalwert: null,
    Berechnet_Alt_Minimalwert: null,
    Berechnet_Alt_Delta: null,
    Berechnet_Alt_Plausibilität: null,
  };
}
