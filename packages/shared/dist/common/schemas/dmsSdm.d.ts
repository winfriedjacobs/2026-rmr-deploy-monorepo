import type { WithMesstypDmsOrSdm } from "@packages/shared/db/dbTypes";
import { z } from "zod";
export declare const MessungSchema: z.ZodObject<{
    messStelle: z.ZodNumber;
    messDatum: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    messStelle: number;
    messDatum: Date;
}, {
    messStelle: number;
    messDatum: Date;
}>;
export type Messung = z.infer<typeof MessungSchema>;
export type MessungWithMesstypDmsOrSdm = Messung & WithMesstypDmsOrSdm;
export type MessungPair = [number, Date];
