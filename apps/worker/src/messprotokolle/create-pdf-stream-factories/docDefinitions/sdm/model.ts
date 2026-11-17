import type { TDocModelSDM } from "~/messprotokolle/sdm/step4CreateDocModel/interfaces/docModel.ts";
import { createPdfReportContentSDM } from "~/messprotokolle/sdm/step5RenderDocDefinition/components";
import type { TDocDefinition } from "../../../dms/step5RenderDocDefinition/interfaces/docDefinition.ts";
import { createDocDefinitions } from "../common/model.ts";

const headerText = "SDM Ergebnisprotokoll";
const pdfInfo = {
  title: "SDM Ergebnisprotokoll",
  author: "RMR",
  subject: "SDM Ergebnisprotokoll",
};

export function createDocDefinitionsSDM(model: TDocModelSDM): TDocDefinition {
  const sdmReportContent = createPdfReportContentSDM(model);
  return createDocDefinitions(sdmReportContent, headerText, pdfInfo);
}
