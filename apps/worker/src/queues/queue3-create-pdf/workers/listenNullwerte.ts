import { createDbService } from "@packages/shared/db/dbService.ts";
import type { MessstellenRangeWithRegion } from "@packages/shared/db/dbTypes.ts";
import { createPdfListeNullwerte } from "~/listen-nullwerte/createPdfListeNullwerte.ts";
import type { Queue3WorkerResult } from "~/queues/queue3-create-pdf/interfaces.ts";

export async function handleJobListeNullwerte(
  jobId: string | undefined,
  payload: MessstellenRangeWithRegion,
): Promise<Queue3WorkerResult> {
  const dbService = await createDbService();
  const { messtyp, region, von, bis } = payload;

  try {
    await createPdfListeNullwerte(dbService, payload, region);
    return {
      status: "success",
      message: `success: handleJobListeNullwerte for ${messtyp} | ${von} bis ${bis}`,
    };
  } catch (error) {
    return {
      status: "error",
      message: `Job Verarbeitung ${jobId} fehlgeschlagen: ${error}`,
    };
  }
}
