import type {
  NullwerteDistanz,
  NullwerteDistanzOriginal,
} from "@packages/shared/db/interfaces/nullwerteDistanz.ts";
import type {
  NullwerteDMS,
  NullwerteDMSOriginal,
} from "@packages/shared/db/interfaces/nullwerteDMS.ts";
import type {
  NullwerteSDM,
  NullwerteSDMOriginal,
} from "@packages/shared/db/interfaces/nullwerteSDM.ts";

export type TNullwertePair =
  | { nullwerte: NullwerteDMS; nullwerteOriginal: NullwerteDMSOriginal }
  | { nullwerte: NullwerteSDM; nullwerteOriginal: NullwerteSDMOriginal }
  | {
      nullwerte: NullwerteDistanz;
      nullwerteOriginal: NullwerteDistanzOriginal;
    };
