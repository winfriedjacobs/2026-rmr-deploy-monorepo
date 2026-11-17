import type { DmsOrSdmOrDistanz } from "@packages/shared/common/constants/dmsOrSdm";
import type { Region } from "@packages/shared/common/constants/regions";
import type {
  DistanzstellenRangeWithRegion,
  MessstellenRangeWithRegion,
} from "@packages/shared/db/dbTypes";

export const nullwertMessstellenKeys = {
  messtyp: (nameQueryFn: string, messtyp: DmsOrSdmOrDistanz) => [
    nameQueryFn,
    messtyp,
  ], // Alle Messstellen für diesen Typ

  messtyp_region: (
    nameQueryFn: string,
    messtyp: DmsOrSdmOrDistanz | null,
    region: Region | null,
  ) => [nameQueryFn, messtyp ?? "", "region", region ?? ""],

  messtyp_range: (
    nameQueryFn: string,
    messstellenRangeWithRegion:
      | MessstellenRangeWithRegion
      | DistanzstellenRangeWithRegion,
  ) => [
    nameQueryFn,
    messstellenRangeWithRegion.messtyp,
    "region",
    messstellenRangeWithRegion.region,
    "range",
    messstellenRangeWithRegion.von,
    messstellenRangeWithRegion.bis,
  ],

  // Beispiele:
  // lists: () => [...userKeys.all, 'list'],
  // detail: (id) => [...userKeys.all, 'detail', id],
  // search: (query) => [...userKeys.all, 'search', { query }],
};
