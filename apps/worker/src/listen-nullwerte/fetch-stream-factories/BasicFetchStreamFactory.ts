import type { Region } from "@packages/shared/common/constants/regions";
import type { BasicDbService } from "@packages/shared/db/basicDbService";
import type { MessstellenRange } from "@packages/shared/db/dbTypes";
import type { DistanzstellenRange } from "@packages/shared/db/dbTypes.ts";
import { from } from "ix/asynciterable";
import { catchError, map } from "ix/asynciterable/operators";
import type { TNullwertePair } from "~/listen-nullwerte/types.ts";

export abstract class BasicFetchStreamFactory<
  T extends TNullwertePair,
  R extends MessstellenRange | DistanzstellenRange =
    | MessstellenRange
    | DistanzstellenRange,
> {
  protected messstellenRange: R;
  protected dbService: BasicDbService;
  protected region: Region | "(---)";

  constructor(
    dbService: BasicDbService,
    messstellenRange: R,
    region: Region | "(---)" = "(---)",
  ) {
    this.dbService = dbService;
    this.messstellenRange = messstellenRange;
    this.region = region;
  }

  abstract fetchMessungenAsStream(
    reducedColumns?: boolean,
  ): AsyncGenerator<T["nullwerteOriginal"]>;

  abstract convertNullwerteForReport(
    nullwerteOriginal: T["nullwerteOriginal"],
  ): T["nullwerte"];

  createStream(): AsyncIterable<T["nullwerte"]> {
    return from(this.fetchMessungenAsStream(false)).pipe(
      map((original) => this.convertNullwerteForReport(original)),
      catchError((err) => {
        console.error("createStream", err);
        throw err;
      }),
    );
  }
}
