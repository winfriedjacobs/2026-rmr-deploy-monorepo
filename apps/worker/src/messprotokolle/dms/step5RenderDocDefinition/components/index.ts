import { Stack } from "pdfmake-wrapper";
import type { TDocModelDMS } from "../../step4CreateDocModel/interfaces/docModel";
import { renderPdfDataForBottomBlock } from "./common/bottomBlock";
import { horizontalLine } from "./common/subElements";
import { createPdfDataForDehnungsmessungBlockDMS } from "./dehnungsmessungBlock";
import { createPdfDataForHeadBlockDMS } from "./headBlock";
import { createPdfDataForIsolationsmessungBlock } from "./isolationsmessungBlock";

export function createPdfReportContentDMS(model: TDocModelDMS): Stack {
  return new Stack([
    createPdfDataForHeadBlockDMS(model.head),
    horizontalLine({
      marginTop: 2.5,
      marginBottom: 7.5,
    }),
    createPdfDataForIsolationsmessungBlock(model.isolationsMessung),
    horizontalLine({
      marginTop: 2.5,
      marginBottom: 7.5,
    }),
    createPdfDataForDehnungsmessungBlockDMS(model.dehnungsMessung),
    horizontalLine({
      marginTop: 2.5,
      marginBottom: 5,
    }),
    ...renderPdfDataForBottomBlock(model.bottom),
  ]);
}
