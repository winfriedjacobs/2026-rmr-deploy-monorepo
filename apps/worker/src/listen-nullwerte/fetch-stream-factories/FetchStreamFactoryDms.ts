import type { MessstellenRange } from "@packages/shared/db/dbTypes";
import type {
  NullwerteDMS,
  NullwerteDMSOriginal,
} from "@packages/shared/db/interfaces/nullwerteDMS";
import { convertDmsNullwerteForReport } from "~/messprotokolle/dms/step3CombinePreviousCurrentAndNullwerte/model/nullwerteDMS";
import { BasicFetchStreamFactory } from "./BasicFetchStreamFactory.ts";

export class FetchStreamFactoryDms extends BasicFetchStreamFactory<
  {
    nullwerte: NullwerteDMS;
    nullwerteOriginal: NullwerteDMSOriginal;
  },
  MessstellenRange
> {
  fetchMessungenAsStream(
    reducedColumns: boolean = true,
  ): AsyncGenerator<NullwerteDMSOriginal> {
    return this.dbService.fetchNullwerteMessungenForRangeAsStream(
      this.messstellenRange,
      reducedColumns,
    ) as AsyncGenerator<NullwerteDMSOriginal>;
  }

  convertNullwerteForReport(
    nullwerteOriginal: NullwerteDMSOriginal,
  ): NullwerteDMS {
    return convertDmsNullwerteForReport(nullwerteOriginal);
  }
}
