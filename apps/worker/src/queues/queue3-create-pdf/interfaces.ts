import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import type {
  DistanzstellenRangeWithRegion,
  MessstellenRangeWithRegion,
  MessstellenRangeWithRegionAndFromDate,
} from "@packages/shared/db/dbTypes";
import type { DistanzstellenRangeWithRegionAndFromDate } from "@packages/shared/db/dbTypes.ts";

export interface MessungSelection {
  messtyp: DmsOrSdm;
  // anstelle von Messung/MessungPair:
  messstelle: number;
  messdatumUhrzeit: string;
}

export interface PayloadMessprotokoll {
  typ: "PayloadMessprotokoll";
  payload: MessungSelection;
}

export interface PayloadListeNullwerte {
  typ: "PayloadListeNullwerte";
  payload: MessstellenRangeWithRegion | DistanzstellenRangeWithRegion;
}

export interface PayloadListeMesswerte {
  typ: "PayloadListeMesswerte";
  payload:
    | MessstellenRangeWithRegionAndFromDate
    | DistanzstellenRangeWithRegionAndFromDate;
}

export type Queue3Payload =
  | PayloadMessprotokoll
  | PayloadListeNullwerte
  | PayloadListeMesswerte;

export type SUCCESS_OR_ERROR_OR_PENDING = "success" | "error" | "pending";

export interface Queue3WorkerResult {
  status: SUCCESS_OR_ERROR_OR_PENDING;
  message?: string;
}
