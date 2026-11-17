import { convertDateToFormattedString } from "@packages/shared/common/utils/formatDate.ts";
import { NOT_AVAILABLE } from "@packages/shared/constants.ts";
import type { DistanzstellenRange } from "@packages/shared/db/dbTypes";
import type {
  NullwerteDistanz,
  NullwerteDistanzOriginal,
} from "@packages/shared/db/interfaces/nullwerteDistanz.ts";
import { convertToStringOrEmptyString } from "~/utils/convert.ts";
import { BasicFetchStreamFactory } from "./BasicFetchStreamFactory.ts";

export class FetchStreamFactoryDistanz extends BasicFetchStreamFactory<
  {
    nullwerte: NullwerteDistanz;
    nullwerteOriginal: NullwerteDistanzOriginal;
  },
  DistanzstellenRange
> {
  fetchMessungenAsStream(
    _reducedColumns: boolean = true,
  ): AsyncGenerator<NullwerteDistanzOriginal> {
    return this.dbService.fetchNullwerteDistanzForRangeAsStream(
      this.messstellenRange,
    ) as AsyncGenerator<NullwerteDistanzOriginal>;
  }

  convertNullwerteForReport(
    nullwerteOriginal: NullwerteDistanzOriginal,
  ): NullwerteDistanz {
    return {
      Messstelle: nullwerteOriginal.Messstelle,
      Datum: convertDateToFormattedString(
        nullwerteOriginal.Datum,
        NOT_AVAILABLE,
        true,
      ),
      "zul Delta Minus": convertToStringOrEmptyString(
        nullwerteOriginal["zul Delta Minus"],
      ),
      "zul Delta Plus": convertToStringOrEmptyString(
        nullwerteOriginal["zul Delta Plus"],
      ),
      Distanzmessung: convertToStringOrEmptyString(
        nullwerteOriginal.Distanzmessung,
      ),
      Bemerkungen: nullwerteOriginal.Bemerkungen ?? "",
      Kilometer: convertToStringOrEmptyString(nullwerteOriginal.Kilometer),
    };
  }
}
