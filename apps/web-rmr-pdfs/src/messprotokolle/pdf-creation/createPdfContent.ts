import { createEmptyPdfMessprotokollForMessung } from "@apps/worker/messprotokolle/createPdfMessprotokoll";
import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import { createDbService } from "@packages/shared/db/dbService";

// ---
//   this module (resp. all the code in this module) is supposed to run server-side
//
//   This is necessary because:
//   a) database access
//   b) Access to local files (*.ttf)
// ---

export async function createPdfContent(messstelle: number, messtyp: DmsOrSdm) {
  const dbService = await createDbService();

  return createEmptyPdfMessprotokollForMessung(dbService, messstelle, messtyp);
}
