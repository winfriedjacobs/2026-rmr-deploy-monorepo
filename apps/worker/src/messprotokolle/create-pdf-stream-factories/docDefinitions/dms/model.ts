import { createPdfReportContentDMS } from "~/messprotokolle/dms/step5RenderDocDefinition/components";
import type { TDocModelDMS } from "../../../dms/step4CreateDocModel/interfaces/docModel.ts";
import type { TDocDefinition } from "../../../dms/step5RenderDocDefinition/interfaces/docDefinition.ts";
import { createDocDefinitions } from "../common/model.ts";

const headerText = "DMS Ergebnisprotokoll";
const pdfInfo = {
  title: "DMS Ergebnisprotokoll",
  author: "RMR",
  subject: "Dehnungsmessstreifen Ergebnisprotokoll", // TODO
};

export function createDocDefinitionsDMS(model: TDocModelDMS): TDocDefinition {
  const dmsReportContent = createPdfReportContentDMS(model);
  return createDocDefinitions(dmsReportContent, headerText, pdfInfo);
}
