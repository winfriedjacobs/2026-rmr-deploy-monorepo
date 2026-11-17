import { convertTimestampToLocalDay } from "@packages/shared/common/convert.ts";
import type {
  MesswerteDistanzForReport,
  MesswerteDistanzOriginal,
} from "@packages/shared/db/interfaces/messwerteDistanz.ts";
import { type AsyncIterableX, from } from "ix/asynciterable";
import {
  catchError,
  concatMap,
  map,
  pairwise,
  startWith,
} from "ix/asynciterable/operators";
import { convertToStringOrEmptyString } from "~/utils/convert.ts";
import { germanNumberString } from "~/utils/formatting";
import { roundToXDecimals } from "~/utils/numbers.ts";
import { BasicFetchStreamFactoryDmsSdm } from "./BasicFetchStreamFactoryDmsSdm.ts";

export class FetchStreamFactoryDistanz extends BasicFetchStreamFactoryDmsSdm<{
  messwerteOriginal: MesswerteDistanzOriginal;
  messwerte: MesswerteDistanzForReport;
}> {
  fetchMessungenAsStream(
    _reducedColumns?: boolean,
  ): AsyncGenerator<MesswerteDistanzOriginal> {
    return this.dbService.fetchMesswerteDistanzForRangeAsStream(
      this.messstellenRange,
      // reducedColumns,
    );
  }

  async *handlePair(
    pair: (MesswerteDistanzOriginal | null)[],
  ): AsyncGenerator<MesswerteDistanzOriginal | string> {
    const [firstItem, secondItem] = pair as [
      MesswerteDistanzOriginal | null,
      MesswerteDistanzOriginal,
    ];
    if (firstItem === null) {
      yield secondItem;
    } else {
      // both are not null
      if (firstItem.Messstelle === secondItem?.Messstelle) {
        // when secondItem.Weg has the same Messstelle as the previous one,
        // we do not show "Weg" (this rule was introduced to ensure clarity in the table)
        secondItem.Weg = "";
      } else {
        // when secondItem.Weg has a different Messstelle than the previous one,
        // we insert an empty row, represented by null
        yield "";
      }
      yield secondItem;
    }
  }

  public createStream(): AsyncIterableX<MesswerteDistanzForReport> {
    return from(this.fetchMessungenAsStream(false)).pipe(
      startWith(null),
      //
      pairwise<MesswerteDistanzOriginal | null>(),
      concatMap((pair) => this.handlePair(pair)),

      map((original) => this.convertMesswerteForReport(original)),
      catchError((err) => {
        console.error(err);
        throw err;
      }),
    );
  }

  async convertMesswerteForReport(
    original: MesswerteDistanzOriginal | string,
  ): Promise<MesswerteDistanzForReport | string> {
    if (typeof original === "string") {
      return original;
    }
    const vorhandenesDeltaMmm =
      (original.Distanzmessung - original.nullwertDistanzMessungM) * 1000; // 1000 because conversion from meter to millimeter
    return {
      Messstelle: convertToStringOrEmptyString(original.Messstelle),

      Datum: convertTimestampToLocalDay(original.Datum),

      Distanzmessung: germanNumberString(
        roundToXDecimals(original.Distanzmessung, 3),
        3,
      ),

      Bemerkungen: convertToStringOrEmptyString(original.Bemerkungen),
      Kilometer: convertToStringOrEmptyString(original.Kilometer),

      Weg: convertToStringOrEmptyString(original.Weg),

      zulDeltaMinusMm: convertToStringOrEmptyString(original.zulDeltaMinusMm),
      zulDeltaPlusMm: convertToStringOrEmptyString(original.zulDeltaPlusMm),
      nullwertDistanzMessungM: germanNumberString(
        roundToXDecimals(original.nullwertDistanzMessungM, 3),
        3,
      ),
      vorhandenesDeltaMmm: germanNumberString(
        roundToXDecimals(vorhandenesDeltaMmm, 0),
      ),
    };
  }
}
