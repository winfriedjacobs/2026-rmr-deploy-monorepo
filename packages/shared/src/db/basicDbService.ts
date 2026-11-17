import type { MessungSelectData } from "@apps/web-rmr-pdfs/messkoffer/typesAndSchemas/messkofferImportData";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import type { MesswerteDistanzOriginal } from "@packages/shared/db/interfaces/messwerteDistanz";
import type { NullwerteDistanzOriginal } from "@packages/shared/db/interfaces/nullwerteDistanz";
import type { NullwerteDMSOriginal } from "@packages/shared/db/interfaces/nullwerteDMS";
import type { B2_B3_basic } from "@packages/shared/db/interfaces/protokollSDM";
import { from, toArray } from "ix/asynciterable";
import type { DmsOrSdm } from "../common/constants/dmsOrSdm";
import type { Region } from "../common/constants/regions";
import type { MessungPair } from "../common/schemas/dmsSdm";
import type {
  DistanzstellenRangeWithRegion,
  DistanzstellenRangeWithRegionAndFromDate,
  MessstellenRangeWithRegion,
  MessstellenRangeWithRegionAndFromDate,
} from "./dbTypes";
import type { NullwerteSDMOriginal } from "./interfaces/nullwerteSDM";
import type {
  BasicProtokollDMSOriginal,
  ProtokollDMSOriginal,
} from "./interfaces/protokollDMSOriginal";
import type {
  BasicProtokollSDMOriginal,
  ProtokollSDMOriginal,
} from "./interfaces/protokollSDMOriginal";

export abstract class BasicDbService {
  abstract close(): void | Promise<void>;

  // DMS

  abstract fetchNullwerteForMessstelle<T extends DmsOrSdm>(
    Messstelle: number | string,
    messtyp: T,
  ): Promise<T extends "DMS" ? NullwerteDMSOriginal : NullwerteSDMOriginal>;

  abstract fetchNullwerteMessungenForRangeAsStream(
    messstellenRangeWithRegion: MessstellenRangeWithRegion,
    reducedColumns?: boolean,
  ): AsyncGenerator<NullwerteDMSOriginal | NullwerteSDMOriginal>;

  async fetchNullwerteMesssungenForRange(
    messstellenRangeWithRegion: MessstellenRangeWithRegion,
    reducedColumns: boolean = true,
  ): Promise<(NullwerteDMSOriginal | NullwerteSDMOriginal)[]> {
    const stream = this.fetchNullwerteMessungenForRangeAsStream(
      messstellenRangeWithRegion,
      reducedColumns,
    );
    return await toArray(from(stream));
  }

  abstract fetchProtokollMessungenForRangeAsStream(
    messstellenRangeWithRegionAndFromDate: MessstellenRangeWithRegionAndFromDate,
    reducedColumns?: boolean,
  ): AsyncGenerator<ProtokollDMSOriginal | ProtokollSDMOriginal>;

  async fetchProtokollMessungenForRange(
    messstellenRangeWithRegionAndFromDate: MessstellenRangeWithRegionAndFromDate,
    reducedColumns?: boolean,
  ): Promise<(ProtokollDMSOriginal | ProtokollSDMOriginal)[]> {
    const stream = this.fetchProtokollMessungenForRangeAsStream(
      messstellenRangeWithRegionAndFromDate,
      reducedColumns,
    );
    return await toArray(from(stream));
  }

  abstract fetchProtokollForMessung(
    messung: MessungPair,
    messtyp: DmsOrSdm,
  ): AsyncGenerator<BasicProtokollDMSOriginal>;

  abstract fetchLatestProtokollForMessstelle(
    messstelle: number,
    messtyp: DmsOrSdm,
  ): AsyncGenerator<BasicProtokollDMSOriginal | BasicProtokollSDMOriginal>;

  abstract fetchProtokollDMSForMessungen(
    forMessungen?: MessungPair[],
  ): AsyncGenerator<BasicProtokollDMSOriginal>;

  abstract fetchProtokollDMSForMessstellen(
    forMessstellen?: number[],
  ): AsyncGenerator<BasicProtokollDMSOriginal>;

  abstract fetchAllDmsMessungenFromDb(): AsyncGenerator<MessungPair>;

  abstract fetchNullwerteMessstellenForRegionFromDb(
    messtyp: DmsOrSdm,
    region: Region,
  ): Promise<number[]>;

  abstract fetchNullwerteDistanzstellenForRegionFromDb(
    region: Region,
  ): Promise<string[]>;

  abstract fetchMesswerteDistanzstellenForRegionFromDb(
    region: Region,
  ): Promise<string[]>;

  abstract fetchNullwerteDistanzForRangeAsStream(
    distanzstellenRangeWithRegion: DistanzstellenRangeWithRegion,
    // reducedColumns?: boolean,
  ): AsyncGenerator<NullwerteDistanzOriginal>;

  async fetchNullwerteDistanzForRange(
    distanzstellenRangeWithRegion: DistanzstellenRangeWithRegion,
    // reducedColumns: boolean = true,
  ): Promise<NullwerteDistanzOriginal[]> {
    const stream = this.fetchNullwerteDistanzForRangeAsStream(
      distanzstellenRangeWithRegion,
      // reducedColumns,
    ) as AsyncGenerator<NullwerteDistanzOriginal>;
    return toArray(from(stream));
  }

  abstract fetchMesswerteDistanzForRangeAsStream(
    distanzstellenRangeWithRegionAndFromDate: DistanzstellenRangeWithRegionAndFromDate,
    // reducedColumns?: boolean,
  ): AsyncGenerator<MesswerteDistanzOriginal>;

  async fetchMesswerteDistanzForRange(
    distanzstellenRangeWithRegionAndFromDate: DistanzstellenRangeWithRegionAndFromDate,
    // reducedColumns: boolean = true,
  ): Promise<MesswerteDistanzOriginal[]> {
    const stream = this.fetchMesswerteDistanzForRangeAsStream(
      distanzstellenRangeWithRegionAndFromDate,
      // reducedColumns,
    ) as AsyncGenerator<NullwerteDistanzOriginal>;
    return toArray(from(stream));
  }

  abstract fetchProtokollMessstellenForRegionFromDb(
    messtyp: DmsOrSdm,
    region: Region,
  ): Promise<number[]>;

  abstract fetchMessungenFromDb(
    messtyp: DmsOrSdm | null,
    messstelle: number | null,
  ): Promise<MessungPair[]>;

  abstract fetch_SDM_DMS_WeginformationBefore(
    messstelle: number,
  ): Promise<string>;

  abstract fetch_SDM_DMS_WeginformationBetween(
    messstelleA: number,
    messstelleB: number,
  ): Promise<string>;

  abstract fetch_SDM_DMS_WeginformationAfter(
    messstelle: number,
  ): Promise<string>;

  // SDM

  abstract fetchLaengsdehnungenAndNullwertLaengsdehnungenFromProtokollDMS(
    Messstelle: number | string,
    day: Date,
  ): Promise<{
    laengsdehnungen: Quadrupel<number>;
    nullwertLaengsdehnungen: Quadrupel<number>;
  } | null>;

  abstract fetchB2AndNullwerteB2FromProtokollSDM(
    Messstelle: number | string,
    day: Date,
  ): Promise<{
    B2: B2_B3_basic<number>;
    nullwerteB2: B2_B3_basic<number>;
  } | null>;

  abstract selectMessstellenWithNullwerteDMSRecords(
    messstellen: number[],
  ): Promise<Set<number>>;

  abstract selectDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(
    messungSelectData: MessungSelectData,
  ): Promise<ProtokollDMSOriginal | null>;

  abstract replaceDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(
    protokollDMSOriginal: ProtokollDMSOriginal,
  ): Promise<boolean>;

  abstract fetchProtokollSDM(): AsyncGenerator<BasicProtokollDMSOriginal>;

  // -- import from Messkoffer

  abstract saveMesskofferImportData(data: MesskofferImportData): Promise<void>;
}
