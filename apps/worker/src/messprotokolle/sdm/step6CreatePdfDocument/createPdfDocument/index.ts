// for DMS and SDM:

import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import "dayjs/locale/de";

import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm.ts";
import { fonts } from "@packages/shared/common/fonts";
import {
  type PathAndPathFilename,
  pathAndFilenameForMessprotokoll,
} from "@packages/shared/common/paths/pdfPaths";
import fse from "fs-extra";
// import hasha from 'hasha'; --> see below (creates hashes)
// import digestStream from "digest-stream";
import pdfmake from "pdfmake";
import type { TDocumentDefinitions } from "pdfmake/interfaces";

dayjs.extend(customParseFormat);
dayjs.locale("de");

export async function createOneDocument(
  messtyp: DmsOrSdm,
  docDefinition: TDocumentDefinitions,
  Messstelle: string,
  messDatum: string,
  messUhrzeit: string,
): Promise<PathAndPathFilename> {
  const { path, filename, pathFilename } = pathAndFilenameForMessprotokoll(
    messtyp,
    Messstelle,
    messDatum,
    messUhrzeit,
  );

  fse.ensureDirSync(path);

  pdfmake.setFonts(fonts);
  const pdfDoc = pdfmake.createPdf(docDefinition);

  await pdfDoc.write(pathFilename);

  return { path, filename, pathFilename };
}

// --
// -- this is interesting due to the use of digestStream (which calculates the hash of the file as it is written to disk)
// --
// export function createOneDocumentORIG(
//   messtyp,
//   docDefinition,
//   Messstelle,
//   MessdatumUhrzeit,
// ) {
//   const pathSeparator = "/";
//
//   // replace colons from MessdatumUhrzeit string with dots for the filename
//   const MessdatumUhrzeitForFilename = MessdatumUhrzeit.split(":").join(".");
//
//   const path = [pathToPdfDocs, messtyp, Messstelle].join(pathSeparator);
//   const filename = `${MessdatumUhrzeitForFilename}.pdf`;
//   const pathFilename = [path, filename].join(pathSeparator);
//
//   return new Promise((res, _rej) => {
//     fse.ensureDirSync(path);
//
//     const printer = new PdfPrinter(fonts);
//     const pdfDoc = printer.createPdfKitDocument(docDefinition);
//     const ws = fs.createWriteStream(pathFilename);
//
//     let hash_key_of_pdf: string;
//     let dataLength: number;
//     const listenerFn = (resultDigest, length: number) => {
//       hash_key_of_pdf = resultDigest;
//       dataLength = length;
//     };
//     const ds = digestStream("md5", "hex", listenerFn); // create instance
//
//     ws.on("close", () => {
//       // we could delay res() for 2 seconds, only for demo purposes
//       // console.log("before 2 sec: on close", pathFilename, new Date());
//       // setTimeout(() => {
//       // 	console.log("after 2 sec: on close", pathFilename, new Date());
//       // 	res({hast, etc...});
//       // }, 2000);
//       res({ dataLength, hash_key_of_pdf });
//     });
//
//     pdfDoc
//       .pipe(ds) // digest and length calculated as it passes through
//       .pipe(ws);
//
//     pdfDoc.end();
//   }).then(async (params) =>
//     fs.promises.stat(pathFilename).then(
//       (
//         { mtime, size }, // mtime, not ctime: last m_odification time // new Date().toISOString(); // === params.dataLength , aber da wir stat.size ja sowieso haben ...
//       ) =>
//         // this is identical to params.hash_key_of_pdf, so not necessary:
//         // const hash_key_of_pdf  = await hasha.fromFile(pathFilename, {algorithm: 'md5'});
//         ({
//           ...params,
//           filesize: size,
//           timestamp_of_pdf: mtime,
//           Messstelle,
//           MessdatumUhrzeit,
//         }),
//     ),
//   );
// }
