import type { BasicDbService } from "@packages/shared/db/basicDbService";
import type {
  PreviousCurrentDMS,
  PreviousCurrentNullDMS,
} from "@packages/shared/db/interfaces/previousCurrentNullDMS";
import { convertDmsNullwerteForReport } from "./nullwerteDMS";

export async function addNullwerteDMS(
  pc: PreviousCurrentDMS,
  db: BasicDbService,
): Promise<PreviousCurrentNullDMS> {
  const {
    current: { Messstelle },
  } = pc;
  const nullwerteOriginal = await db.fetchNullwerteForMessstelle(
    Messstelle,
    "DMS",
  );
  const nullwerte = convertDmsNullwerteForReport(nullwerteOriginal);

  return { ...pc, nullwerte };
}
