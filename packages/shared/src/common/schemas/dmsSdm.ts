import type { WithMesstypDmsOrSdm } from "@packages/shared/db/dbTypes";
import { z } from "zod";

// Das Laufzeit-Schema (für die Validierung)
export const MessungSchema = z.object({
  messStelle: z.number().int().positive(),
  messDatum: z.date(),
});

// Der TypeScript-Typ (extrahiert aus dem Schema)
export type Messung = z.infer<typeof MessungSchema>;

export type MessungWithMesstypDmsOrSdm = Messung & WithMesstypDmsOrSdm;

// simpler version: just a pair of number and date
export type MessungPair = [number, Date]; // todo/goal: replace MessungPair with Messung or MessungWithMesstypDmsOrSdm
