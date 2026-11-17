import type { PathAndPathFilename } from "@packages/shared/common/paths/pdfPaths";
import type { TDocModelDMS } from "../../dms/step4CreateDocModel/interfaces/docModel";
import type { TDocDefinition } from "../../dms/step5RenderDocDefinition/interfaces/docDefinition";
import { createOneDocument } from "./createPdfDocument";

export async function createOneDMSDocument(
  [docModel, docDef]: [TDocModelDMS, TDocDefinition], // pass the parameters as pair and not as two positional params, due to the invocation in a pipe
): Promise<PathAndPathFilename> {
  const messstelle = docModel.head.nr || "0";
  const messDatum = docModel.head.messDatum;
  const messUhrzeit = docModel.head.messUhrzeit;

  return await createOneDocument(
    "DMS",
    docDef,
    messstelle,
    messDatum,
    messUhrzeit,
  );
}
