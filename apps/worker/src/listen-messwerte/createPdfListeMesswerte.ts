import type { BasicDbService } from "@packages/shared/db/basicDbService.ts";
import type {
  DistanzstellenRangeWithRegionAndFromDate,
  MessstellenRangeWithRegionAndFromDate,
} from "@packages/shared/db/dbTypes.ts";
import { toArray } from "ix/asynciterable";
import { FetchStreamFactoryDistanz } from "./fetch-stream-factories/FetchStreamFactoryDistanz.ts";
import { FetchStreamFactoryDms } from "./fetch-stream-factories/FetchStreamFactoryDms.ts";
import { FetchStreamFactorySdm } from "./fetch-stream-factories/FetchStreamFactorySdm.ts";
import { PdfDocumentFactoryDistanz } from "./pdf-document-factories/PdfDocumentFactoryDistanz.ts";
import { PdfDocumentFactoryDms } from "./pdf-document-factories/PdfDocumentFactoryDms.ts";
import { PdfDocumentFactorySdm } from "./pdf-document-factories/PdfDocumentFactorySdm.ts";

export async function createPdfListeMesswerte(
  dbService: BasicDbService,
  messstellenRange:
    | MessstellenRangeWithRegionAndFromDate
    | DistanzstellenRangeWithRegionAndFromDate,
) {
  // 1. define factory objects
  let streamFactory:
    | FetchStreamFactoryDms
    | FetchStreamFactorySdm
    | FetchStreamFactoryDistanz;
  let pdfDocumentFactory:
    | PdfDocumentFactoryDms
    | PdfDocumentFactorySdm
    | PdfDocumentFactoryDistanz;

  switch (messstellenRange.messtyp) {
    case "DMS":
      streamFactory = new FetchStreamFactoryDms(dbService, messstellenRange);
      pdfDocumentFactory = new PdfDocumentFactoryDms(messstellenRange);
      break;
    case "SDM":
      streamFactory = new FetchStreamFactorySdm(dbService, messstellenRange);
      pdfDocumentFactory = new PdfDocumentFactorySdm(messstellenRange);
      break;
    case "Distanz":
      streamFactory = new FetchStreamFactoryDistanz(
        dbService,
        messstellenRange,
      );
      pdfDocumentFactory = new PdfDocumentFactoryDistanz(messstellenRange);
  }

  // 2. read data from db
  const stream = streamFactory.createStream();
  const items = await toArray(stream);

  // 3. create pdf document
  await pdfDocumentFactory.createPdfDocumentFromArray(items);
}
