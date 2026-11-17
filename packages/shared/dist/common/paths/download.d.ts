import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import type { MessungPair } from "@packages/shared/common/schemas/dmsSdm";
import type { MessstellenRangeWithRegion } from "@packages/shared/db/dbTypes";
export type DownloadSubject = [url: string, downloadFilename: string];
export declare function makeDownloadUrlForMessprotokoll(dmsOrSdm: DmsOrSdm, messung: MessungPair): DownloadSubject;
export declare function makeDownloadUrlForListeNullwerte(messstellenRangeWithRegion: MessstellenRangeWithRegion): DownloadSubject;
export declare function makeDownloadUrlForListeMesswerte(messstellenRangeWithRegion: MessstellenRangeWithRegion): DownloadSubject;
