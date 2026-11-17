import type { DmsOrSdmOrDistanz } from "@packages/shared/common/constants/dmsOrSdm";
import type { Region } from "@packages/shared/common/constants/regions";
import type {
  DistanzstellenRangeWithFromDate,
  MessstellenRangeWithFromDate,
} from "@packages/shared/db/dbTypes";

export const protokollMessstellenKeys = {
  messtyp: (nameQueryFn: string, messtyp: DmsOrSdmOrDistanz) => [
    nameQueryFn,
    messtyp,
  ], // Alle Messstellen für diesen Typ

  messtyp_region: (
    nameQueryFn: string,
    messtyp: DmsOrSdmOrDistanz | null,
    region: Region | null,
  ) => [nameQueryFn, messtyp || "xxx", "region", region || "xxx"],

  messtyp_range: (
    nameQueryFn: string,
    messstellenRange:
      | MessstellenRangeWithFromDate
      | DistanzstellenRangeWithFromDate,
  ) => [
    nameQueryFn,
    messstellenRange.messtyp || "xxx",
    "range",
    messstellenRange.von,
    messstellenRange.bis,
    "fromDate",
    messstellenRange.fromDate || "",
  ],
};
