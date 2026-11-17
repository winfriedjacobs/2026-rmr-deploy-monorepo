import { createDbService } from "@packages/shared/db/dbService.ts";
import type { MessstellenRangeWithRegionAndFromDate } from "@packages/shared/db/dbTypes.ts";

import { createPdfListeMesswerte } from "~/listen-messwerte/createPdfListeMesswerte.ts";
import type { Queue3WorkerResult } from "~/queues/queue3-create-pdf/interfaces.ts";

export async function handleJobListeMesswerte(
  jobId: string | undefined,
  payload: MessstellenRangeWithRegionAndFromDate,
): Promise<Queue3WorkerResult> {
  const dbService = await createDbService();
  const { messtyp, von, bis, fromDate } = payload;

  console.log("DDD handleJobListeMesswerte", payload);

  try {
    await createPdfListeMesswerte(dbService, payload);
    return {
      status: "success",
      message: `success: handleJobListeNullwerte for ${messtyp} | ${von} bis ${bis} | fromDate: ${fromDate}`,
    };
  } catch (error) {
    return {
      status: "error",
      message: `Job Verarbeitung ${jobId} fehlgeschlagen: ${error}`,
    };
  }
}
