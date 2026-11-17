import { MesskofferImportData, MessungSelectData } from "@apps/web-rmr-pdfs/messkoffer/typesAndSchemas/messkofferImportData";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import type { MesswerteDistanzOriginal } from "@packages/shared/db/interfaces/messwerteDistanz";
import type { NullwerteDistanzOriginal } from "@packages/shared/db/interfaces/nullwerteDistanz";
import type { NullwerteDMSOriginal } from "@packages/shared/db/interfaces/nullwerteDMS";
import type { B2_B3_basic } from "@packages/shared/db/interfaces/protokollSDM";
import type { BindParameters, Connection } from "oracledb";
import type { DmsOrSdm } from "../../common/constants/dmsOrSdm";
import { type Region } from "../../common/constants/regions";
import type { MessungPair } from "../../common/schemas/dmsSdm";
import { BasicDbService } from "../basicDbService";
import type { DistanzstellenRangeWithRegion, DistanzstellenRangeWithRegionAndFromDate, MessstellenRangeWithRegion, MessstellenRangeWithRegionAndFromDate } from "../dbTypes";
import type { NullwerteSDMOriginal } from "../interfaces/nullwerteSDM";
import type { BasicProtokollDMSOriginal, ProtokollDMSOriginal } from "../interfaces/protokollDMSOriginal";
import type { BasicProtokollSDMOriginal, ProtokollSDMOriginal } from "../interfaces/protokollSDMOriginal";
export declare function getDbConnection(): Promise<Connection>;
/**
 * Stellt eine Verbindung zur Oracle-Datenbank her.
 */
export declare class OracleService extends BasicDbService {
    private connection;
    ensureDb(): Promise<void>;
    queryStream(sql: string, bindParams?: BindParameters, resultAsArray?: boolean): AsyncGenerator;
    close(): Promise<void>;
    fetchNullwerteForMessstelle<T extends DmsOrSdm>(Messstelle: number | string, messtyp: T): Promise<T extends "DMS" ? NullwerteDMSOriginal : NullwerteSDMOriginal>;
    fetchNullwerteMessungenForRangeAsStream(messstellenRangeWithRegion: MessstellenRangeWithRegion, reducedColumns?: boolean): AsyncGenerator<NullwerteDMSOriginal | NullwerteSDMOriginal>;
    fetchProtokollMessungenForRangeAsStream(messstellenRangeWithRegionAndFromDate: MessstellenRangeWithRegionAndFromDate, reducedColumns?: boolean): AsyncGenerator<ProtokollDMSOriginal | ProtokollSDMOriginal>;
    fetchProtokollDMSForMessungen(forMessungen?: MessungPair[]): AsyncGenerator<BasicProtokollDMSOriginal>;
    fetchProtokollForMessung(messung: MessungPair, messtyp: DmsOrSdm): AsyncGenerator<BasicProtokollDMSOriginal>;
    fetchLatestProtokollForMessstelle(messstelle: number, messtyp: DmsOrSdm): AsyncGenerator<BasicProtokollDMSOriginal | BasicProtokollSDMOriginal>;
    fetchProtokollDMSForMessstellen(forMessstellen?: number[]): AsyncGenerator<BasicProtokollDMSOriginal>;
    fetchProtokollSDM(): AsyncGenerator<BasicProtokollDMSOriginal>;
    fetchAllDmsMessungenFromDb(): AsyncGenerator<MessungPair>;
    fetchNullwerteMessstellenForRegionFromDb(messtyp: DmsOrSdm, region: Region): Promise<number[]>;
    fetchNullwerteDistanzstellenForRegionFromDb(region: Region): Promise<string[]>;
    fetchNullwerteDistanzForRangeAsStream(distanzstellenRangeWithRegion: DistanzstellenRangeWithRegion): AsyncGenerator<NullwerteDistanzOriginal>;
    fetchMesswerteDistanzForRangeAsStream(distanzstellenRangeWithRegionAndFromDate: DistanzstellenRangeWithRegionAndFromDate): AsyncGenerator<MesswerteDistanzOriginal>;
    fetchProtokollMessstellenForRegionFromDb(messtyp: DmsOrSdm, region: Region): Promise<number[]>;
    fetchMessungenFromDb(messtyp: DmsOrSdm | null, messstelle: number | null): Promise<MessungPair[]>;
    fetchMesswerteDistanzstellenForRegionFromDb(region: Region): Promise<string[]>;
    fetch_SDM_DMS_WeginformationBefore(messstelle: number): Promise<string>;
    fetch_SDM_DMS_WeginformationBetween(messstelleA: number, messstelleB: number): Promise<string>;
    fetch_SDM_DMS_WeginformationAfter(messstelle: number): Promise<string>;
    fetchLaengsdehnungenAndNullwertLaengsdehnungenFromProtokollDMS(messstelle: number | string, messdatumUhrzeit: Date): Promise<{
        laengsdehnungen: Quadrupel<number | null>;
        nullwertLaengsdehnungen: Quadrupel<number | null>;
    } | null>;
    fetchB2AndNullwerteB2FromProtokollSDM(messstelle: number | string, messdatumUhrzeit: Date): Promise<{
        B2: B2_B3_basic<number>;
        nullwerteB2: B2_B3_basic<number>;
    } | null>;
    selectMessstellenWithNullwerteDMSRecords(messstellen: number[]): Promise<Set<number>>;
    selectDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(messungSelectData: MessungSelectData): Promise<ProtokollDMSOriginal | null>;
    saveMesskofferImportData(data: MesskofferImportData): void;
}
