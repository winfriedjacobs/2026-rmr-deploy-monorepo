import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import "dayjs/locale/de";
import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm.ts";
import { fonts } from "@packages/shared/common/fonts";
import { pathAndFilenameForMessprotokoll } from "@packages/shared/common/paths/pdfPaths.ts";
import fse from "fs-extra";
// import hasha from 'hasha'; --> see below (creates hashes)
// import digestStream from "digest-stream";
import pdfmake from "pdfmake";
import type { TDocumentDefinitions } from "pdfmake/interfaces";
import type { TDocDefinition } from "../../dms/step5RenderDocDefinition/interfaces/docDefinition.ts";

dayjs.extend(customParseFormat);
dayjs.locale("de");

export interface PathAndPathFilename {
  path: string;
  filename?: string;
  pathFilename: string;
}

export async function createOneDocument(
  dmsOrSdm: DmsOrSdm,
  docDefinition: TDocDefinition,
  Messstelle: string,
  messDatum: string,
  messUhrzeit: string,
): Promise<PathAndPathFilename> {
  const { path, filename, pathFilename } = pathAndFilenameForMessprotokoll(
    dmsOrSdm,
    Messstelle,
    messDatum,
    messUhrzeit,
  );

  fse.ensureDirSync(path);

  pdfmake.setFonts(fonts);
  const pdfDoc = pdfmake.createPdf(docDefinition as TDocumentDefinitions);

  console.log("pdfDoc writes to:", pathFilename);
  await pdfDoc.write(pathFilename);

  return { path, filename, pathFilename };
}

export async function createOneDocumentAsBuffer(
  docDefinition: TDocDefinition,
): Promise<Buffer> {
  pdfmake.setFonts(fonts);
  const pdfDoc = pdfmake.createPdf(docDefinition as TDocumentDefinitions);
  return pdfDoc.getBuffer();
}
