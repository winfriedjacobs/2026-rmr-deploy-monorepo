import type { DistanzstellenRange, DistanzstellenRangeWithFromDate, MessstellenRange, MessstellenRangeWithFromDate } from "@packages/shared/db/dbTypes";
import type { DmsOrSdm } from "../constants/dmsOrSdm.ts";
import type { MessungPair } from "../schemas/dmsSdm.ts";
export interface PathAndPathFilename {
    path: string;
    filename?: string;
    pathFilename: string;
}
export declare function joinPaths(...parts: string[]): string;
export declare const createKeyForMessprotokoll: (dmsOrSdm: DmsOrSdm, messung: MessungPair) => string;
export declare const createKeyForListenNullwerte: (messstellenRange: MessstellenRange | DistanzstellenRange) => string;
export declare const createKeyForListenMesswerte: (messstellenRange: MessstellenRangeWithFromDate | DistanzstellenRangeWithFromDate) => string;
export declare const createFilenameForMessprotokoll: (dmsOrSdm: DmsOrSdm, messung: MessungPair) => string;
export declare const createFilenameForListenNullwerte: (messstellenRange: MessstellenRange | DistanzstellenRange) => string;
export declare const createFilenameForListenMesswerte: (messstellenRange: MessstellenRangeWithFromDate | DistanzstellenRangeWithFromDate) => string;
export declare function makePathAndPathFilenameForMessprotokoll(dmsOrSdm: DmsOrSdm, messung: MessungPair): PathAndPathFilename;
export declare function pathAndFilenameForMessprotokoll(dmsOrSdm: DmsOrSdm, messstelle: string, messDatum: string, messUhrzeit: string): PathAndPathFilename;
export declare function makePathAndPathFilenameForListeNullwerte(messstellenRange: MessstellenRange | DistanzstellenRange): PathAndPathFilename;
export declare function makePathAndPathFilenameForListeMesswerte(messstellenRange: MessstellenRangeWithFromDate | DistanzstellenRangeWithFromDate): PathAndPathFilename;
