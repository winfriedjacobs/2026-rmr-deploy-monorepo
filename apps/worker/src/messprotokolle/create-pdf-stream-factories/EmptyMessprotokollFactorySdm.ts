import { combinePreviousAndCurrent } from "@packages/shared/common/model/previousCurrentNull.ts";
import type { BasicDbService } from "@packages/shared/db/basicDbService.ts";
import type { PairPreviousAndCurrent } from "@packages/shared/db/interfaces/previousCurrentNull.ts";
import type {
  PreviousCurrentNullSDM,
  PreviousCurrentSDM,
} from "@packages/shared/db/interfaces/previousCurrentNullSDM.ts";
import type {
  B2_B3_basic,
  ProtokollSDMForProtocol,
} from "@packages/shared/db/interfaces/protokollSDM.ts";
import {
  type BasicProtokollSDMOriginal,
  createEmptyProtokollSDMOriginal,
} from "@packages/shared/db/interfaces/protokollSDMOriginal.ts";
import { first, from } from "ix/asynciterable";
import {
  endWith,
  map,
  pairwise,
  startWith,
  takeLast,
} from "ix/asynciterable/operators";
import { createOneDocumentAsBuffer } from "~/messprotokolle/create-pdf-stream-factories/createPdfDocument";
import { createDocDefinitionsSDM } from "~/messprotokolle/create-pdf-stream-factories/docDefinitions/sdm/model.ts";
import { convertSdmDataForProtocol } from "~/messprotokolle/sdm/step2TransformProtokollData/convert/convertSdmDataForProtocol.ts";
import { addNullwerteSDM } from "~/messprotokolle/sdm/step3CombinePreviousCurrentAndNullwerte/model/previousCurrentNull.ts";
import type { TDocModelSDM } from "~/messprotokolle/sdm/step4CreateDocModel/interfaces/docModel.ts";
import { empty_sdm_messwerte_set } from "~/messprotokolle/sdm/step4CreateDocModel/model/empty_sdm_messwerte_set.ts";
import { convertToStringOrEmptyString } from "~/utils/convert.ts";
import type { TDocDefinition } from "../dms/step5RenderDocDefinition/interfaces/docDefinition";
import { createDocModelSDM } from "../sdm/step4CreateDocModel/model/docModel";

export class EmptyMessprotokollFactorySdm {
  protected dbService: BasicDbService;
  protected messStelle: number;
  protected messtyp: "SDM";

  constructor(dbService: BasicDbService, messStelle: number, messtyp: "SDM") {
    this.dbService = dbService;
    this.messStelle = messStelle;
    this.messtyp = messtyp;

    /**
     *  example for testing:
     *  If we want to create a completely blank Messprotokoll
     *  — without a corresponding Nullwerte entry —
     *  for a non-existent Messstelle ‘300’

       this.messStelle = (
          300
            // Sample demo: If we want to create a completely blank Messprotokoll
            // — without a corresponding Nullwerte entry —
            // for a non-existent Messstelle ‘300’
        );
     */
  }

  public async runStream() {
    const stream = from(
      // step 1: start with latest Messung, later we add an EmptyProtokollDMS
      this.dbService.fetchLatestProtokollForMessstelle(
        this.messStelle,
        this.messtyp,
      ), // this.messStelle),  // 300
    ).pipe(
      // TODO: catchError fehlt!

      startWith(
        createEmptyProtokollSDMOriginal(this.messStelle),
        // This is used if the stream (that starts with from() above) is empty.
        // This element will be skipped (see takeLast(1) below), if the stream yields (at least) one element.
      ),
      endWith(
        createEmptyProtokollSDMOriginal(this.messStelle),
        // append an empty object that stands for the current Messung/measurement = a new , still empty Messung/measurement
      ),

      // step 2
      map<BasicProtokollSDMOriginal, ProtokollSDMForProtocol>((original) =>
        convertSdmDataForProtocol(original, false),
      ),

      // step 3: combine previous, current and nullwerte objects
      pairwise(),

      map<PairPreviousAndCurrent<ProtokollSDMForProtocol>, PreviousCurrentSDM>(
        combinePreviousAndCurrent<ProtokollSDMForProtocol>,
      ),

      map<PreviousCurrentSDM, PreviousCurrentNullSDM>(
        (pcn: PreviousCurrentSDM) => addNullwerteSDM(pcn, this.dbService),
      ),

      // step 3.1:
      // from the 1 or 2 (regularly 2) elements, we take only the last, because:
      //  in case of 1 element: no difference
      //  in case of 2 elements: the first one was only needed for the "vorherige Messung" values ("previous")
      //   of the second document; so the first element but it is not created as PDF
      takeLast(1),

      map<PreviousCurrentNullSDM, PreviousCurrentNullSDM>(
        copyTheValuesFromNullwerte,
        // because here we don't have values in the Nullwerte* fields,
        //  which are empty because they come from createEmptyProtokollDMSOriginal()
      ),

      // step 3.2: (omitted because we now want to overwrite an existing document)
      //  only when the according PDF file does NOT exist, we continue with creating the PDF document
      // DEACTIVATED; we create it always!
      // filter(async (pcn) => {
      //   const messung: MessungPair = [
      //     Number(pcn.current.Messstelle),
      //     new Date(pcn.current.messdatumUhrzeitISO as string),
      //   ];
      //   return await pdfFileDoesNotExist2(messung, "DMS");
      // }),

      // step 4: create DocModel

      map<PreviousCurrentNullSDM, TDocModelSDM>(createDocModelSDM),

      // step 5: create DocDefinition
      map<TDocModelSDM, TDocDefinition>(createDocDefinitionsSDM), // Unterschied zu createPdfReportContentSDM?

      // step 6: stream the PDF document from a buffer
      map<TDocDefinition, Buffer>(createOneDocumentAsBuffer),
    );

    return await first(stream);
  }
}

function copyTheValuesFromNullwerte(
  original: PreviousCurrentNullSDM,
): PreviousCurrentNullSDM {
  const emptyMesswerte = empty_sdm_messwerte_set();

  const emptyB2: B2_B3_basic<null> = emptyMesswerte.B2;
  const emptyB3: B2_B3_basic<null> = emptyMesswerte.B3;

  original.current.NullwertMessdatum = convertToStringOrEmptyString(
    original.nullwerte?.Messdatum,
  );
  original.current.NullwertBemerkungen = convertToStringOrEmptyString(
    original.nullwerte?.Bemerkungen,
  );

  original.current.NullwertB2 = original.nullwerte?.B2 ?? emptyB2;
  original.current.NullwertB3 = original.nullwerte?.B3 ?? emptyB3;

  return original;
}
