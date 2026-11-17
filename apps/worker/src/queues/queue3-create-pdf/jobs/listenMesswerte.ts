import { createKeyForListenMesswerte } from "@packages/shared/common/paths/pdfPaths.ts";
import type {
  DistanzstellenRangeWithRegionAndFromDate,
  MessstellenRangeWithFromDate,
} from "@packages/shared/db/dbTypes.ts";

export function createJobNameListeMesswerte(
  payload:
    | MessstellenRangeWithFromDate
    | DistanzstellenRangeWithRegionAndFromDate,
) {
  return createKeyForListenMesswerte(payload);
}
