import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm.ts";
import type { Region } from "@packages/shared/common/constants/regions.ts";
import type { DocModelBottom } from "@packages/shared/db/interfaces/docModel";
import type { B2_B3 } from "@packages/shared/db/interfaces/protokollSDM";

export interface DocModelHeadSDM {
  messungTyp: DmsOrSdm;
  nr: string | null;
  bereich: Region | null;
  messDatum: string;
  messUhrzeit: string;
  wetter: string;
  rohrTemperatur: string;
  temperaturVergleichsStab: string;
}

export interface DocModelNullwerteSDM {
  datum: string;
  anlass: string;
  B2: B2_B3;
  B3: B2_B3;
}

export interface DocModelB3B2MessungSDM {
  datum: string;
  A: string;
  B: string;
  C: string;
  D: string;
}

export interface DocModelDehnungsMessungB3B2SDM {
  letzteMessung: DocModelB3B2MessungSDM;
  aktuelleMessung: DocModelB3B2MessungSDM;
}

export interface TDocModelSDM {
  head: DocModelHeadSDM;
  nullwerte: DocModelNullwerteSDM;
  dehnungsMessung: DocModelDehnungsMessungB3B2SDM;
  bottom: DocModelBottom;
}
