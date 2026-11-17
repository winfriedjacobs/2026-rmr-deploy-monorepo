import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import { PATH_PREFIX_DOWNLOAD } from "@packages/shared/common/constants/paths";
import type { MessungPair } from "@packages/shared/common/schemas/dmsSdm";
import type { MessstellenRangeWithRegion } from "@packages/shared/db/dbTypes";
import {
  makePathAndPathFilenameForListeMesswerte,
  makePathAndPathFilenameForListeNullwerte,
  makePathAndPathFilenameForMessprotokoll,
} from "./pdfPaths";

export type DownloadSubject = [url: string, downloadFilename: string];

export function makeDownloadUrlForMessprotokoll(
  dmsOrSdm: DmsOrSdm,
  messung: MessungPair,
): DownloadSubject {
  // const messstelle = messung[0];
  // const messungDateTime = toLocalISOStringWithOffset(messung[1]);
  // const url = `/download/pdfs/${messtyp.toLowerCase()}/${messstelle}/${messungDateTime}.pdf`;
  // const downloadFilename = `${messtyp.toLowerCase()}_${messstelle}_${messungDateTime}.pdf`;

  const {
    path: _,
    filename,
    pathFilename,
  } = makePathAndPathFilenameForMessprotokoll(dmsOrSdm, messung);
  const downloadFilename = filename || "no_filename.pdf";

  const url = `${PATH_PREFIX_DOWNLOAD}/${pathFilename}`;
  return [url, downloadFilename];
}

export function makeDownloadUrlForListeNullwerte(
  messstellenRangeWithRegion: MessstellenRangeWithRegion,
): DownloadSubject {
  // const messstelle = messung[0];
  // const messungDateTime = toLocalISOStringWithOffset(messung[1]);
  // const url = `/download/pdfs/${messtyp.toLowerCase()}/${messstelle}/${messungDateTime}.pdf`;
  // const downloadFilename = `${messtyp.toLowerCase()}_${messstelle}_${messungDateTime}.pdf`;

  const {
    path: _,
    filename,
    pathFilename,
  } = makePathAndPathFilenameForListeNullwerte(messstellenRangeWithRegion);
  const downloadFilename = filename || "no_filename.pdf";

  const url = `${PATH_PREFIX_DOWNLOAD}/${pathFilename}`;
  return [url, downloadFilename];
}

export function makeDownloadUrlForListeMesswerte(
  messstellenRangeWithRegion: MessstellenRangeWithRegion,
): DownloadSubject {
  const {
    path: _,
    filename,
    pathFilename,
  } = makePathAndPathFilenameForListeMesswerte(messstellenRangeWithRegion);
  const downloadFilename = filename || "no_filename.pdf";

  const url = `${PATH_PREFIX_DOWNLOAD}/${pathFilename}`;
  return [url, downloadFilename];
}
