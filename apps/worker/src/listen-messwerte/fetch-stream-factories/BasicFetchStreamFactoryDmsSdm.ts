import type { BasicDbService } from "@packages/shared/db/basicDbService.ts";
import type { MessstellenRangeWithRegionAndFromDate } from "@packages/shared/db/dbTypes.ts";
import type { ProtokollSDMOriginal } from "@packages/shared/db/interfaces/protokollSDMOriginal.ts";
import { type AsyncIterableX, from } from "ix/asynciterable";
import {
  catchError,
  concatMap,
  endWith,
  map,
  pairwise,
  startWith,
} from "ix/asynciterable/operators";
import type {
  MessstellenRangeFor,
  TMesswertePair,
} from "~/listen-messwerte/types.ts";

export abstract class BasicFetchStreamFactoryDmsSdm<T extends TMesswertePair> {
  protected dbService: BasicDbService;
  protected messstellenRange: MessstellenRangeFor<T>;

  constructor(
    dbService: BasicDbService,
    messstellenRange: MessstellenRangeFor<T>,
  ) {
    this.dbService = dbService;
    this.messstellenRange = messstellenRange;
  }

  fetchMessungenAsStream(
    reducedColumns?: boolean,
  ): AsyncGenerator<T["messwerteOriginal"]> {
    return this.dbService.fetchProtokollMessungenForRangeAsStream(
      this.messstellenRange as MessstellenRangeWithRegionAndFromDate,
      reducedColumns,
    ) as AsyncGenerator<ProtokollSDMOriginal>;
  }

  abstract convertMesswerteForReport(
    original: T["messwerteOriginal"],
  ): Promise<T["messwerte"]>;

  protected createStreamWithWeginformation(): AsyncIterable<
    T["messwerte"] | string
  > {
    return from(this.fetchMessungenAsStream(false)).pipe(
      startWith(null),
      endWith(null),
      pairwise<T["messwerteOriginal"] | null>(),
      concatMap((pair) => this.handlePair(pair)),
      map(async (item) => {
        if (typeof item === "string") {
          return item;
        }
        return await this.convertMesswerteForReport(item);
      }),
      catchError((err) => {
        console.error(err);
        throw err;
      }),
    );
  }

  protected createStreamWithoutWeginformation(): AsyncIterable<T["messwerte"]> {
    return from(this.fetchMessungenAsStream(false)).pipe(
      map((original) => this.convertMesswerteForReport(original)),
      catchError((err) => {
        console.error(err);
        throw err;
      }),
    );
  }

  public createStream(): AsyncIterableX<T["messwerte"] | string> {
    const { withWeginformation } = this.messstellenRange;
    return withWeginformation
      ? this.createStreamWithWeginformation()
      : this.createStreamWithoutWeginformation();
  }

  async *handlePair(
    pair: (T["messwerteOriginal"] | null)[],
  ): AsyncGenerator<T["messwerteOriginal"] | string> {
    const [firstItem, secondItem] = pair;

    if (firstItem === null && secondItem !== null) {
      //  we want the weginformation just before secondItem
      const weginformation =
        await this.dbService.fetch_SDM_DMS_WeginformationBefore(
          secondItem.Messstelle,
        );
      if (weginformation) {
        yield weginformation;
      }
      yield secondItem;
    } else if (firstItem !== null && secondItem !== null) {
      // if firstItem.Messstelle and secondItem.Messstelle are different,
      //  we want the weginformation between firstItem and secondItem
      if (firstItem.Messstelle !== secondItem.Messstelle) {
        const weginformation =
          await this.dbService.fetch_SDM_DMS_WeginformationBetween(
            firstItem.Messstelle,
            secondItem.Messstelle,
          );
        if (weginformation) {
          yield weginformation;
        }
      }
      yield secondItem;
    } else if (firstItem !== null && secondItem === null) {
      // we want the weginformation just after firstItem

      const weginformation =
        await this.dbService.fetch_SDM_DMS_WeginformationAfter(
          firstItem.Messstelle,
        );
      if (weginformation) {
        yield weginformation;
      }
      // DO NOT yield secondItem because it is null
    } else {
      // then (firstItem === null && secondItem === null)
      // do nothing, because then there is no item and no weginformation to yield
    }
  }
}
