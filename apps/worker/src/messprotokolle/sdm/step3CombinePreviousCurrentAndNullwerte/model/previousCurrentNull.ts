import type { BasicDbService } from "@packages/shared/db/basicDbService";
import type {
  PreviousCurrentNullSDM,
  PreviousCurrentSDM,
} from "@packages/shared/db/interfaces/previousCurrentNullSDM";
import { convertSdmNullwerteForReport } from "./nullwerteSDM";

export async function addNullwerteSDM(
  pc: PreviousCurrentSDM,
  db: BasicDbService,
): Promise<PreviousCurrentNullSDM> {
  const {
    current: { Messstelle },
  } = pc;

  const nullwerteOriginal = await db.fetchNullwerteForMessstelle(
    Messstelle,
    "SDM",
  );

  // console.log("--- nullwerteOriginal A ---", nullwerteOriginal);

  const nullwerte = convertSdmNullwerteForReport(nullwerteOriginal);
  return { ...pc, nullwerte };
}
