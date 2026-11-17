import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm.ts";
import type { Region } from "@packages/shared/common/constants/regions.ts";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes.ts";
import type { DocModelBottom } from "@packages/shared/db/interfaces/docModel.ts";
import type {
  DMSMesswerteSet,
  DMSMesswerteSetMitDatum,
  DMSMesswerteSetMitDatumOnlyNulls,
} from "./messungen";

export interface DocModelHeadDMS {
  messungTyp: DmsOrSdm;
  nr: string | null;
  bereich: Region | null;
  messDatum: string;
  messUhrzeit: string;
  wetter: string;
  aussentemperatur: string;
  leitungsdruck: string;
}

export interface DocModelIsolationsMessungDMS {
  letzteMessung: DMSMesswerteSetMitDatum | DMSMesswerteSetMitDatumOnlyNulls;
  aktuelleMessung: DMSMesswerteSet;
  messmarken: Quadrupel<string | null>;
}

export interface DocModelDehnungsMessungDMS
  extends DocModelIsolationsMessungDMS {
  nullwertMessung: DMSMesswerteSetMitDatum | DMSMesswerteSetMitDatumOnlyNulls;
}

export interface TDocModelDMS {
  head: DocModelHeadDMS;
  isolationsMessung: DocModelIsolationsMessungDMS;
  dehnungsMessung: DocModelDehnungsMessungDMS;
  bottom: DocModelBottom;
}
