import type { Region } from "@packages/shared/common/constants/regions";
import type { BasicDbService } from "@packages/shared/db/basicDbService";
import type {
  DistanzstellenRange,
  MessstellenRange,
} from "@packages/shared/db/dbTypes";
import { toArray } from "ix/asynciterable";
import { FetchStreamFactoryDistanz } from "~/listen-nullwerte/fetch-stream-factories/FetchStreamFactoryDistanz.ts";
import { FetchStreamFactoryDms } from "~/listen-nullwerte/fetch-stream-factories/FetchStreamFactoryDms.ts";
import { FetchStreamFactorySdm } from "~/listen-nullwerte/fetch-stream-factories/FetchStreamFactorySdm.ts";
import { PdfDocumentFactoryDistanz } from "~/listen-nullwerte/pdf-document-factories/PdfDocumentFactoryDistanz.ts";
import { PdfDocumentFactoryDms } from "~/listen-nullwerte/pdf-document-factories/PdfDocumentFactoryDms.ts";
import { PdfDocumentFactorySdm } from "~/listen-nullwerte/pdf-document-factories/PdfDocumentFactorySdm.ts";

export async function createPdfListeNullwerte(
  dbService: BasicDbService,
  messstellenRange: MessstellenRange | DistanzstellenRange,
  region: Region, // instead of this parameter, use a messstellenRange type with region ??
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
      pdfDocumentFactory = new PdfDocumentFactoryDms(messstellenRange, region);
      break;
    case "SDM":
      streamFactory = new FetchStreamFactorySdm(dbService, messstellenRange);
      pdfDocumentFactory = new PdfDocumentFactorySdm(messstellenRange, region);
      break;
    case "Distanz":
      streamFactory = new FetchStreamFactoryDistanz(
        dbService,
        messstellenRange,
      );
      pdfDocumentFactory = new PdfDocumentFactoryDistanz(
        messstellenRange,
        region,
      );
  }

  // 2. read data from db
  const stream = streamFactory.createStream();
  const items = await toArray(stream);

  // 3. create pdf document
  await pdfDocumentFactory.createPdfDocumentFromArray(items);
}
