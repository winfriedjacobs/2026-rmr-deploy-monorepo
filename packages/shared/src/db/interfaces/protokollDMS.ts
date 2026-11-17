import type { NOT_AVAILABLE } from "../../constants.ts";
import type { Quadrupel } from "./basicTypes.ts";

export type TLaengsdehnung = Quadrupel<string>;
export type TLaengsdehnungWithNulls = Quadrupel<null>; // when we have an empty TUmfangsdehnung which is supposed to be invisible in the document

export type TUmfangsdehnung = [string, null, null, string]; // we only use two values, but they are often displayed as a quadrupel
export type TUmfangsdehnungWithNulls = Quadrupel<null>; // when we have an empty TUmfangsdehnung which is supposed to be invisible in the document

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
  NullwertLaengsdehnung: TLaengsdehnung | TLaengsdehnungWithNulls; // was TLaengsdehnung
  NullwertUmfangsdehnung: TUmfangsdehnung | TUmfangsdehnungWithNulls; // was TUmfangsdehnung
  NullwertBemerkungen: string | null;
  Berechnet_Alt_MaximaleLaengsdehnung: string | null;
  Berechnet_Alt_Maximalwert: string | null;
  Berechnet_Alt_Minimalwert: string | null;
  Berechnet_Alt_Delta: string | null;
  Berechnet_Alt_Plausibilität: string | null;
  // PDF_ist_abgespeichert: string | null;  // TODO
}

export type ProtokollDMSForProtocol = ProtokollDMS & {
  laengsdehnung_promille: string;
  biegeanteil_promille: string;
  plausibilität: string;
};
