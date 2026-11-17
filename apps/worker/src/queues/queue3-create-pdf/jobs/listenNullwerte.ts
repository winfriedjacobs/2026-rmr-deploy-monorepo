import { createKeyForListenNullwerte } from "@packages/shared/common/paths/pdfPaths.ts";
import type {
  DistanzstellenRange,
  MessstellenRange,
} from "@packages/shared/db/dbTypes.ts";

export function createJobNameListeNullwerte(
  payload: MessstellenRange | DistanzstellenRange,
) {
  return createKeyForListenNullwerte(payload);
}
