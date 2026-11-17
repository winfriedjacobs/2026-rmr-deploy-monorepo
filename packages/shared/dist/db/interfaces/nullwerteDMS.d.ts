import type { Kriterium, Timestamp } from "@packages/shared/db/interfaces/basic";
import type { Quadrupel } from "./basicTypes";
import type { TLaengsdehnung, TUmfangsdehnung } from "./protokollDMS.ts";
export interface NullwerteDMS {
    Messstelle: string;
    Messdatum: string;
    "Mess-Anlass": string;
    KriteriumPressung: string;
    KriteriumZerrung: string;
    Grad: Quadrupel<string>;
    Laengsdehnung: TLaengsdehnung;
    Umfangsdehnung: TUmfangsdehnung;
    Bemerkungen: string;
    Wandstaerke: string;
}
export interface NullwerteDMSOriginal {
    Messstelle: number;
    Messdatum: Timestamp;
    "Mess-Anlass": string;
    KriteriumPressung: Kriterium | null;
    KriteriumZerrung: Kriterium | null;
    Grad1: number | null;
    Grad2: number | null;
    Grad3: number | null;
    Grad4: number | null;
    Laengsdehnung1: number | null;
    Laengsdehnung2: number | null;
    Laengsdehnung3: number | null;
    Laengsdehnung4: number | null;
    Umfangsdehnung1: number | null;
    Umfangsdehnung4: number | null;
    Bemerkungen: string | null;
    Wandstaerke?: string | null;
}
