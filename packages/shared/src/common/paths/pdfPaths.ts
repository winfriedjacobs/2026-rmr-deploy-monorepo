import { toLocalDateString } from "@apps/web-rmr-pdfs/utils/date";
import type {
  DistanzstellenRange,
  DistanzstellenRangeWithFromDate,
  MessstellenRange,
  MessstellenRangeWithFromDate,
} from "@packages/shared/db/dbTypes";
import dayjs from "dayjs";
import type { DmsOrSdm } from "../constants/dmsOrSdm.ts";
import {
  pathToPdfListenMesswerte,
  pathToPdfListenNullwerte,
  pathToPdfMessprotokolle,
} from "../constants/paths";
import type { MessungPair } from "../schemas/dmsSdm.ts";

export interface PathAndPathFilename {
  path: string;
  filename?: string;
  pathFilename: string;
}

const TEMPLATE_FOR_FILENAME = "YYYY-MM-DDTHH.mm.ss";

export function joinPaths(...parts: string[]) {
  // we cannot use the node:paths library in the frontend!
  return parts.join("/").replace(/\/+/g, "/");
}

export const createKeyForMessprotokoll = (
  dmsOrSdm: DmsOrSdm,
  messung: MessungPair,
): string => {
  const [messstelle, messdatumUhrzeitForFilenameOriginal] = messung;
  const messdatumUhrzeitForFilename = dayjs(
    messdatumUhrzeitForFilenameOriginal,
  ).format(TEMPLATE_FOR_FILENAME);

  return `${dmsOrSdm}_${messstelle}_${messdatumUhrzeitForFilename}`;
};

export const createKeyForListenNullwerte = (
  messstellenRange: MessstellenRange | DistanzstellenRange,
): string => {
  const { messtyp, von, bis } = messstellenRange;
  return `nullwerte-${messtyp}-${von}-${bis}`;
};

export const createKeyForListenMesswerte = (
  messstellenRange:
    | MessstellenRangeWithFromDate
    | DistanzstellenRangeWithFromDate,
): string => {
  const { messtyp, von, bis, fromDate } = messstellenRange;
  let result = `messwerte-${messtyp}-${von}-${bis}`; // ${strFromDate}
  if (fromDate) {
    // In the next line, we do not use toLocalISOStringWithOffset(), because fromDate represents only the date part
    //  and not the time part.
    const postfix = toLocalDateString(fromDate).replace(/:/g, "."); // replace all colons with dots;
    result += `_fromDate-${postfix}`;
  }
  return result;
};

export const createFilenameForMessprotokoll = (
  dmsOrSdm: DmsOrSdm,
  messung: MessungPair,
): string => {
  const keyForMessung = createKeyForMessprotokoll(dmsOrSdm, messung);
  return `${keyForMessung}.pdf`;
};

export const createFilenameForListenNullwerte = (
  messstellenRange: MessstellenRange | DistanzstellenRange,
): string => {
  // throw new Error("HIER");
  const keyForMessung = createKeyForListenNullwerte(messstellenRange);
  return `${keyForMessung}.pdf`;
};

export const createFilenameForListenMesswerte = (
  messstellenRange:
    | MessstellenRangeWithFromDate
    | DistanzstellenRangeWithFromDate,
): string => {
  const keyForMessung = createKeyForListenMesswerte(messstellenRange);
  return `${keyForMessung}.pdf`;
};

export function makePathAndPathFilenameForMessprotokoll(
  dmsOrSdm: DmsOrSdm,
  messung: MessungPair,
): PathAndPathFilename {
  // throw new Error("HIER2");
  const [messstelle, _messdatumUhrzeit] = messung;

  const filename = createFilenameForMessprotokoll(dmsOrSdm, messung);

  const path = joinPaths(
    pathToPdfMessprotokolle,
    dmsOrSdm.toLowerCase(),
    `${messstelle}`,
  );
  const pathFilename = joinPaths(path, filename);

  return { path, filename, pathFilename };
}

export function pathAndFilenameForMessprotokoll(
  dmsOrSdm: DmsOrSdm,
  messstelle: string,
  messDatum: string,
  messUhrzeit: string,
): PathAndPathFilename {
  const messdatumUhrzeitForFilename = dayjs(
    `${messDatum} ${messUhrzeit}`, //  messDatum and messUhrzeit are of formats "DD.MM.YYYY" and "HH:mm:ss"
    "DD.MM.YYYY HH:mm:ss",
  ).toDate();
  const messung: MessungPair = [
    Number(messstelle),
    messdatumUhrzeitForFilename,
  ];
  return makePathAndPathFilenameForMessprotokoll(dmsOrSdm as DmsOrSdm, messung);
}

export function makePathAndPathFilenameForListeNullwerte(
  messstellenRange: MessstellenRange | DistanzstellenRange,
): PathAndPathFilename {
  console.log(messstellenRange);
  const { messtyp } = messstellenRange;
  const outputPath = joinPaths(pathToPdfListenNullwerte, messtyp.toLowerCase());
  const filename = createFilenameForListenNullwerte(messstellenRange);
  const pathFilename = joinPaths(outputPath, filename);

  return { path: outputPath, filename, pathFilename };
}

export function makePathAndPathFilenameForListeMesswerte(
  messstellenRange:
    | MessstellenRangeWithFromDate
    | DistanzstellenRangeWithFromDate,
): PathAndPathFilename {
  const { messtyp } = messstellenRange;
  const outputPath = joinPaths(pathToPdfListenMesswerte, messtyp.toLowerCase());
  const filename = createFilenameForListenMesswerte(messstellenRange);
  const pathFilename = joinPaths(outputPath, filename);

  return { path: outputPath, filename, pathFilename };
}
