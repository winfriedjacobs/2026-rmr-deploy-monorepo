import type { MessstellenRange } from "@packages/shared/db/dbTypes";
import type {
  NullwerteSDM,
  NullwerteSDMOriginal,
} from "@packages/shared/db/interfaces/nullwerteSDM";
import { convertSdmNullwerteForReport } from "~/messprotokolle/sdm/step3CombinePreviousCurrentAndNullwerte/model/nullwerteSDM";
import { BasicFetchStreamFactory } from "./BasicFetchStreamFactory.ts";

export class FetchStreamFactorySdm extends BasicFetchStreamFactory<
  {
    nullwerte: NullwerteSDM;
    nullwerteOriginal: NullwerteSDMOriginal;
  },
  MessstellenRange
> {
  fetchMessungenAsStream(
    reducedColumns: boolean = true,
  ): AsyncGenerator<NullwerteSDMOriginal> {
    return this.dbService.fetchNullwerteMessungenForRangeAsStream(
      this.messstellenRange,
      reducedColumns,
    ) as AsyncGenerator<NullwerteSDMOriginal>;
  }

  convertNullwerteForReport(
    nullwerteOriginal: NullwerteSDMOriginal,
  ): NullwerteSDM {
    return convertSdmNullwerteForReport(nullwerteOriginal);
  }
}
