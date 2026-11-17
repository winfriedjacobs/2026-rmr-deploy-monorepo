import { Stack } from "pdfmake-wrapper";
import type { TDocModelSDM } from "~/messprotokolle/sdm/step4CreateDocModel/interfaces/docModel.ts";
import { createPdfDataForDehnungsmessungBlockSDM } from "~/messprotokolle/sdm/step5RenderDocDefinition/components/dehnungsmessungBlock.ts";
import { createPdfDataForHeadBlockSDM } from "~/messprotokolle/sdm/step5RenderDocDefinition/components/headBlock.ts";
import { createPdfDataForNullwerteBlockSDM } from "~/messprotokolle/sdm/step5RenderDocDefinition/components/nullwerteBlock.ts";
import { renderPdfDataForBottomBlock } from "./common/bottomBlock";
import { horizontalLine } from "./common/subElements";

export function createPdfReportContentSDM(model: TDocModelSDM): Stack {
  return new Stack([
    ...createPdfDataForHeadBlockSDM(model.head),

    horizontalLine({
      marginTop: 2.5,
      marginBottom: 7.5,
    }),

    createPdfDataForNullwerteBlockSDM(model.nullwerte),

    horizontalLine({
      marginTop: 2.5,
      marginBottom: 7.5,
    }),

    createPdfDataForDehnungsmessungBlockSDM(model.dehnungsMessung),

    horizontalLine({
      marginTop: 2.5,
      marginBottom: 5,
    }),

    ...renderPdfDataForBottomBlock(model.bottom),
  ]);
}
