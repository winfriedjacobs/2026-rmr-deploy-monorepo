import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm.ts";
import type { MessungWithMesstypDmsOrSdm } from "@packages/shared/common/schemas/dmsSdm.ts";
import type { BasicDbService } from "@packages/shared/db/basicDbService.ts";
import { EmptyMessprotokollFactoryDms } from "~/messprotokolle/create-pdf-stream-factories/EmptyMessprotokollFactoryDms.ts";
import { EmptyMessprotokollFactorySdm } from "~/messprotokolle/create-pdf-stream-factories/EmptyMessprotokollFactorySdm.ts";
import { MessprotokollFactoryDms } from "~/messprotokolle/create-pdf-stream-factories/MessprotokollFactoryDms.ts";
import { MessprotokollFactorySdm } from "~/messprotokolle/create-pdf-stream-factories/MessprotokollFactorySdm.ts";

export async function createPdfMessprotokollForMessung(
  dbService: BasicDbService,
  messungWithMesstypDmsOrSdm: MessungWithMesstypDmsOrSdm,
): Promise<void> {
  const { messStelle, messDatum } = messungWithMesstypDmsOrSdm;
  const messung = { messStelle, messDatum };
  let streamFactory: MessprotokollFactoryDms | MessprotokollFactorySdm;
  switch (messungWithMesstypDmsOrSdm.messtyp) {
    case "DMS": {
      streamFactory = new MessprotokollFactoryDms(
        dbService,
        messung,
        messungWithMesstypDmsOrSdm.messtyp,
      );
      await streamFactory.runStream();
      break;
    }
    case "SDM": {
      streamFactory = new MessprotokollFactorySdm(
        dbService,
        messung,
        messungWithMesstypDmsOrSdm.messtyp,
      );
      break;
    }
  }
  await streamFactory.runStream();
}

export async function createEmptyPdfMessprotokollForMessung(
  dbService: BasicDbService,
  messStelle: number,
  messtyp: DmsOrSdm,
) {
  let streamFactory:
    | EmptyMessprotokollFactoryDms
    | EmptyMessprotokollFactorySdm;
  switch (messtyp) {
    case "DMS":
      streamFactory = new EmptyMessprotokollFactoryDms(
        dbService,
        messStelle,
        messtyp,
      );
      break;
    case "SDM":
      streamFactory = new EmptyMessprotokollFactorySdm(
        dbService,
        messStelle,
        messtyp,
      );
      break;
  }
  return await streamFactory.runStream();
}
