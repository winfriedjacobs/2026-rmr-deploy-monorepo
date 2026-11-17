// --- originally extracted from SQLite
// noinspection SpellCheckingInspection

import type { Kriterium, Timestamp } from "./basic.ts";

export interface BasicProtokollSDMOriginal {
  Messstelle: number;
  MessdatumUhrzeit: Date | null; // Timestamp
  PersonalNr?: number | null;
  Wetter?: string | null;
  Temperatur: number | null;
  Bemerkungen?: string | null;
  B3_A: number | null;
  B3_B: number | null;
  B3_C: number | null;
  B3_D: number | null;
  B2_A: number | null;
  B2_B: number | null;
  B2_C: number | null;
  B2_D: number | null;
  NullwertMessdatum: Timestamp | null;
  "Mess-Anlass"?: string | null;
  KriteriumPressung: Kriterium | null;
  KriteriumZerrung: Kriterium | null;
  Temperaturvergleichsstab: number | null;
  PositionAMessmarke: number | null;
  NullwertB3_A: number | null;
  NullwertB3_B: number | null;
  NullwertB3_C: number | null;
  NullwertB3_D: number | null;
  NullwertB2_A: number | null;
  NullwertB2_B: number | null;
  NullwertB2_C: number | null;
  NullwertB2_D: number | null;
  NullwertBemerkungen: string | null;
  Berechnet_Alt_MaximaleLaengsdehnung: number | null;
  Berechnet_Alt_Maximalwert: number | null;
  Berechnet_Alt_Delta: number | null;
  Berechnet_Alt_Minimalwert: number | null;
  Berechnet_Alt_Plausibilität: number | null;
}

export interface ProtokollSDMOriginal extends BasicProtokollSDMOriginal {
  Messdatum?: string | null;
  "Mess-Uhrzeit"?: string | null;
}

export interface ProtokollSDMOriginalWithHashKey
  extends BasicProtokollSDMOriginal {
  hash_key_of_pdf: string;
}

export function createEmptyProtokollSDMOriginal(
  Messstelle: number,
): ProtokollSDMOriginal {
  return {
    Messstelle,
    MessdatumUhrzeit: null,
    Temperatur: null,

    B3_A: null,
    B3_B: null,
    B3_C: null,
    B3_D: null,
    B2_A: null,
    B2_B: null,
    B2_C: null,
    B2_D: null,

    NullwertMessdatum: null,
    "Mess-Anlass": null,
    KriteriumPressung: null,
    KriteriumZerrung: null,
    Temperaturvergleichsstab: null,
    PositionAMessmarke: null,

    NullwertB3_A: null,
    NullwertB3_B: null,
    NullwertB3_C: null,
    NullwertB3_D: null,
    NullwertB2_A: null,
    NullwertB2_B: null,
    NullwertB2_C: null,
    NullwertB2_D: null,
    NullwertBemerkungen: null,

    Berechnet_Alt_MaximaleLaengsdehnung: null,
    Berechnet_Alt_Maximalwert: null,
    Berechnet_Alt_Minimalwert: null,
    Berechnet_Alt_Delta: null,
    Berechnet_Alt_Plausibilität: null,
  };
}
