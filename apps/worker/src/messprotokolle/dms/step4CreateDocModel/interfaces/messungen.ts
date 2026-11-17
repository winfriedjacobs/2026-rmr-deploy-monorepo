import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm.ts";
import type { NOT_AVAILABLE } from "@packages/shared/constants";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import type {
  TLaengsdehnung,
  TLaengsdehnungWithNulls,
  TUmfangsdehnung,
  TUmfangsdehnungWithNulls,
} from "@packages/shared/db/interfaces/protokollDMS";

export interface DMSMesswerteSet {
  laengsdehnung: TLaengsdehnung;
  umfangsdehnung: TUmfangsdehnung;
}

export interface DMSMesswerteSetOnlyNulls {
  laengsdehnung: TLaengsdehnungWithNulls;
  umfangsdehnung: TUmfangsdehnungWithNulls;
}

export interface DMSMesswerteSetMitDatum extends DMSMesswerteSet {
  datum: string;
}

export interface DMSMesswerteSetMitDatumOnlyNulls
  extends DMSMesswerteSetOnlyNulls {
  datum: null | typeof NOT_AVAILABLE;
}

export interface AktuelleDMSMessung {
  aussentemperatur: string;
  bemerkungen: string;
  biegeanteil_promille: string;
  laengsdehnung_promille: string;
  dehnungsMessung: DMSMesswerteSet;
  isolationsMessung: DMSMesswerteSet;
  kriteriumPressung: string;
  kriteriumZerrung: string;
  leitungsdruck: string;
  messDatum: string;
  // messDatumUhrzeit: string;
  messmarken: Quadrupel<string | null>;
  messUhrzeit: string;
  messungTyp: DmsOrSdm;
  nr: string;
  personalNr: string;
  plausibilität: string;
  wetter: string;
}

export interface LetzteDMSMessung {
  datum: string;
  isolationsMessung: DMSMesswerteSet;
  dehnungsMessung: DMSMesswerteSet;
}

export interface LetzteDMSMessungWithNulls {
  datum: null | typeof NOT_AVAILABLE; // We allow both null and NOT_AVAILABLE because this field is only used to create the document and not to test for null.
  isolationsMessung: DMSMesswerteSetOnlyNulls;
  dehnungsMessung: DMSMesswerteSetOnlyNulls;
}

export interface NullwertDMSMessung {
  datum: string | null;
  dehnungsMessung: DMSMesswerteSet;
}
