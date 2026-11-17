import { z } from "zod";

export const MesskofferImportDataSchema = z.object({
  intern1: z.string().describe("intern1"),
  intern2: z.number().int().describe("intern2"),
  Messstelle: z.number().int().describe("Messstelle"),
  tagUndMonat: z.number().int().describe("Tag und Monat"),
  jahr: z.number().int().describe("Jahr"),
  stundeUndMinute: z.number().int().describe("Stunde und Minute"),
  sekunde: z.number().describe("Sekunde"),
  MessdatumUhrzeit: z.date().optional().describe("Messdatum/-Uhrzeit"),

  PersonalNr: z.number().int().describe("Personal-Nr"),

  Laengsdehnung1: z.number().describe("Längsdehnung 1"),
  Laengsdehnung2: z.number().describe("Längsdehnung 2"),
  Laengsdehnung3: z.number().describe("Längsdehnung 3"),
  Laengsdehnung4: z.number().describe("Längsdehnung 4"),

  Umfangsdehnung1: z.number().describe("Umfangsdehnung 1"),
  Umfangsdehnung4: z.number().describe("Umfangsdehnung 4"),

  IsowertLaengsdehnung1: z.number().describe("Iso-Längsdehnung 1"),
  IsowertLaengsdehnung2: z.number().describe("Iso-Längsdehnung 2"),
  IsowertLaengsdehnung3: z.number().describe("Iso-Längsdehnung 3"),
  IsowertLaengsdehnung4: z.number().describe("Iso-Längsdehnung 4"),

  IsowertUmfangsdehnung1: z.number().describe("Iso-Umfangsdehnung 1"),
  IsowertUmfangsdehnung4: z.number().describe("Iso-Umfangsdehnung 4"),

  Feuchte: z.number().describe("Feuchte"),
  Temperatur: z.number().describe("Temperatur"),
});

export type MesskofferImportData = z.infer<typeof MesskofferImportDataSchema>;

export type MessungSelectData = Pick<
  MesskofferImportData,
  "Messstelle" | "MessdatumUhrzeit"
>;

export const BASIC_DATEIMPORT_FIELDS = [
  "jahr",
  "tagUndMonat",
  "stundeUndMinute",
  "sekunde",
];

export const BASIC_DATEIMPORT_FIELDS_DESCRIPTIONS =
  BASIC_DATEIMPORT_FIELDS.reduce((acc: Record<string, string>, field) => {
    acc[field] = MesskofferImportDataSchema.shape[field].description;
    return acc;
  }, {});
