import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm.ts";
import type { NOT_AVAILABLE } from "@packages/shared/constants";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import type { B2_B3_basic } from "@packages/shared/db/interfaces/protokollSDM.ts";

export interface SDMMesswerteSet {
  B2: B2_B3_basic<string | number>;
  B3: B2_B3_basic<string | number>;
}

export interface SDMMesswerteSetOnlyNulls {
  B2: B2_B3_basic<null>;
  B3: B2_B3_basic<null>;
}

export interface SDMMesswerteSetMitDatum extends SDMMesswerteSet {
  datum: string;
}

export interface SDMMesswerteSetMitDatumOnlyNulls
  extends SDMMesswerteSetOnlyNulls {
  datum: null | typeof NOT_AVAILABLE;
}

export interface AktuelleSDMMessung {
  // TODO
  aussentemperatur: string;
  bemerkungen: string;
  biegeanteil_promille: string;
  laengsdehnung_promille: string;
  dehnungsMessung: SDMMesswerteSet;
  isolationsMessung: SDMMesswerteSet;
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

export interface LetzteSDMMessung {
  datum: string;
  isolationsMessung: SDMMesswerteSet;
  dehnungsMessung: SDMMesswerteSet;
}

export interface LetzteSDMMessungWithNulls {
  datum: null | typeof NOT_AVAILABLE; // We allow both null and NOT_AVAILABLE because this field is only used to create the document and not to test for null.
  isolationsMessung: SDMMesswerteSetOnlyNulls;
  dehnungsMessung: SDMMesswerteSetOnlyNulls;
}

export interface NullwertSDMMessung {
  datum: string | null;
  dehnungsMessung: SDMMesswerteSet;
}
