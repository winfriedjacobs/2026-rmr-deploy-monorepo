import path from "node:path";
import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import { makePathAndPathFilenameForMessprotokoll } from "@packages/shared/common/paths/pdfPaths";
import type { MessungPair } from "@packages/shared/common/schemas/dmsSdm";
import type { BasicProtokollDMSOriginal } from "@packages/shared/db/interfaces/protokollDMSOriginal";

// version 1: with parameter "messungOriginal: BasicProtokollDMSOriginal"

export async function pdfFileExists1(
  messungOriginal: BasicProtokollDMSOriginal,
  dmsOrSdm: DmsOrSdm = "DMS",
): Promise<boolean> {
  const messung: MessungPair = [
    messungOriginal.Messstelle,
    messungOriginal.MessdatumUhrzeit,
  ];
  return await pdfFileExists2(messung, dmsOrSdm);
}

export async function pdfFileDoesNotExist1(
  messungOriginal: BasicProtokollDMSOriginal,
  dmsOrSdm: DmsOrSdm = "DMS",
): Promise<boolean> {
  const messung: MessungPair = [
    messungOriginal.Messstelle,
    messungOriginal.MessdatumUhrzeit,
  ];
  return await pdfFileDoesNotExist2(messung, dmsOrSdm);
}

// version 2: with parameter "messungOriginal: MessungPair"

export async function pdfFileExists2(
  messung: MessungPair,
  dmsOrSdm: DmsOrSdm = "DMS",
): Promise<boolean> {
  // TODO: let DmsOrSdm be part of MessungPair (and rename MessungPair)

  const { /* path, filename, */ pathFilename } =
    makePathAndPathFilenameForMessprotokoll(dmsOrSdm, messung);

  const absolutePathFilename = path.resolve(pathFilename);
  console.log(
    "XXX-3",
    absolutePathFilename /*{messtyp, messung, path, filename, pathFilename} */,
  );

  const exists = await Bun.file(absolutePathFilename).exists();

  console.log("XXX-4 path", absolutePathFilename, " exists: ", exists);

  return exists;
}

export async function pdfFileDoesNotExist2(
  messung: MessungPair,
  dmsOrSdm: DmsOrSdm = "DMS",
): Promise<boolean> {
  return !(await pdfFileExists2(messung, dmsOrSdm));
}
