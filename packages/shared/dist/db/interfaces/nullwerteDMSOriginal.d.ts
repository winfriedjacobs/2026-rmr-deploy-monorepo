import type { Kriterium, Timestamp, TMessstelle } from "./basic";
export interface NullwerteDMSOriginal {
	Messstelle: TMessstelle;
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
}
