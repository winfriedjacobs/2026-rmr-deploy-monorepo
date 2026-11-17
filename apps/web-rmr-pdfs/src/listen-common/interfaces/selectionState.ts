import type { DmsOrSdmOrDistanz } from "@packages/shared/common/constants/dmsOrSdm";
import type { Region } from "@packages/shared/common/constants/regions";

export interface SelectionState<T extends number | string> {
  messtyp: DmsOrSdmOrDistanz | null;
  region: Region | null;

  von?: T | null;
  bis?: T | null;
  fromDate?: Date | null;
  withWeginformation?: boolean;

  // Actions
  setMesstyp: (typ: DmsOrSdmOrDistanz | null) => DmsOrSdmOrDistanz | null;
  setRegion: (region: Region | null) => Region | null;
  setVon: (num: T | null) => T | null;
  setBis: (num: T | null) => T | null;
  setFromDate: (date: Date | null) => Date | null;
  setMitWeginformation: (checked: boolean) => boolean;

  resetAuswahl: () => void;
  reset: () => void;
}
