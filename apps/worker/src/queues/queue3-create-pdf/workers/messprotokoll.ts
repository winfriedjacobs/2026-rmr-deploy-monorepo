import { fromLocalISOStringWithOffset } from "@apps/web-rmr-pdfs/utils/date.ts";
import type { MessungWithMesstypDmsOrSdm } from "@packages/shared/common/schemas/dmsSdm.ts";
import { createDbService } from "@packages/shared/db/dbService.ts";
import { createPdfMessprotokollForMessung } from "~/messprotokolle/createPdfMessprotokoll.ts";
import type {
  MessungSelection,
  Queue3WorkerResult,
} from "~/queues/queue3-create-pdf/interfaces.ts";

export async function handleJobMessprotokoll(
  jobId: string | undefined,
  payload: MessungSelection,
): Promise<Queue3WorkerResult> {
  const dbService = await createDbService();
  const { messtyp, messstelle, messdatumUhrzeit } = payload;

  const messungWithMesstypDmsOrSdm: MessungWithMesstypDmsOrSdm = {
    messStelle: messstelle,
    messDatum: fromLocalISOStringWithOffset(messdatumUhrzeit),
    messtyp: messtyp,
  };

  await createPdfMessprotokollForMessung(dbService, messungWithMesstypDmsOrSdm); // TODO: try/catch
  return {
    status: "success",
    message: `success: job ${jobId} | handleJobMessprotokoll for ${messtyp} | ${messstelle} | ${messdatumUhrzeit}`,
  };
}
