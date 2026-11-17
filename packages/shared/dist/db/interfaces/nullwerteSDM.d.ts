import type { Kriterium, Timestamp } from "./basic";
import type { B2_B3 } from "./protokollSDM.ts";
export interface NullwerteSDMOriginal {
    Messstelle: number;
    Messdatum: Timestamp;
    "Mess-Anlass": string | null;
    KriteriumPressung: Kriterium | null;
    KriteriumZerrung: Kriterium | null;
    Temperaturvergleichsstab: number | null;
    PositionAMessmarke: number | null;
    Bemerkungen: string | null;
    B3_A: number | null;
    B3_B: number | null;
    B3_C: number | null;
    B3_D: number | null;
    B2_A: number | null;
    B2_B: number | null;
    B2_C: number | null;
    B2_D: number | null;
    Wandstaerke: string;
}
export interface NullwerteSDM {
    Messstelle: string;
    Messdatum: string;
    "Mess-Anlass": string;
    KriteriumPressung: string;
    KriteriumZerrung: string;
    Temperaturvergleichsstab: string;
    PositionAMessmarke: string;
    Bemerkungen: string;
    B3: B2_B3;
    B2: B2_B3;
    Wandstaerke?: string | null;
}
