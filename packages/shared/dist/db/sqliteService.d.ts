import { Database } from "bun:sqlite";
import type { NullwerteDMSOriginal } from "@packages/shared/db/interfaces/nullwerteDMS";
import { type Region } from "../common/constants/regions";
import type { MessungPair } from "../common/schemas/dmsSdm";
import { BasicDbService } from "./basicDbService";
import type { MessstellenRange } from "./dbTypes";
import type { NullwerteSDMOriginal } from "./interfaces/nullwerteSDM";
import type { BasicProtokollDMSOriginal } from "./interfaces/protokollDMSOriginal";
/**
 * Stellt eine Verbindung zur SQLite-Datenbank her und stellt Methoden zur Verwaltung der Daten bereit.
 */
export declare class SQliteService extends BasicDbService {
    db: Database | null;
    constructor();
    close(): void;
    fetchNullwerteDMSForMessstelle(Messstelle: number | string): Promise<NullwerteDMSOriginal>;
    fetchNullwerteMesssungenForRange(messstellenRange: MessstellenRange): Promise<NullwerteDMSOriginal[]>;
    fetchProtokollDMSForMessungen(forMessungen?: MessungPair[]): AsyncGenerator<BasicProtokollDMSOriginal>;
    fetchNullwerteSDMForMessstelle(Messstelle: number | string): Promise<NullwerteSDMOriginal>;
    fetchProtokollSDM(): AsyncGenerator<BasicProtokollDMSOriginal>;
    fetchMessungenFromDb(messstelle: number | null): Promise<MessungPair[]>;
    fetchNullwerteMessstellenForRegionFromDb(region: Region): Promise<number[]>;
}
