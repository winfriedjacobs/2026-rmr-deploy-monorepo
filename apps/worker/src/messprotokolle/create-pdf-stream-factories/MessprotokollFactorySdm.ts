import { combinePreviousAndCurrent } from "@packages/shared/common/model/previousCurrentNull.ts";
import type { PathAndPathFilename } from "@packages/shared/common/paths/pdfPaths.ts";
import type {
  Messung,
  MessungPair,
} from "@packages/shared/common/schemas/dmsSdm.ts";
import { NOT_AVAILABLE } from "@packages/shared/constants.ts";
import type { BasicDbService } from "@packages/shared/db/basicDbService.ts";
import type { PairPreviousAndCurrent } from "@packages/shared/db/interfaces/previousCurrentNull.ts";
import type { PreviousCurrentSDM } from "@packages/shared/db/interfaces/previousCurrentNullSDM.ts";
import type { ProtokollSDMForProtocol } from "@packages/shared/db/interfaces/protokollSDM.ts";
import {
  type BasicProtokollSDMOriginal,
  createEmptyProtokollSDMOriginal,
} from "@packages/shared/db/interfaces/protokollSDMOriginal.ts";
import dayjs from "dayjs";
import { from } from "ix/asynciterable";
import { map, pairwise, startWith, takeLast } from "ix/asynciterable/operators";
import { createOneDocument } from "~/messprotokolle/create-pdf-stream-factories/createPdfDocument";
import { createDocDefinitionsSDM } from "~/messprotokolle/create-pdf-stream-factories/docDefinitions/sdm/model.ts";
import { convertSdmDataForProtocol } from "~/messprotokolle/sdm/step2TransformProtokollData/convert/convertSdmDataForProtocol.ts";
import type { TDocModelSDM } from "~/messprotokolle/sdm/step4CreateDocModel/interfaces/docModel.ts";
import type { TDocDefinition } from "../dms/step5RenderDocDefinition/interfaces/docDefinition";
import { createDocModelSDM } from "../sdm/step4CreateDocModel/model/docModel";

export class MessprotokollFactorySdm {
  protected dbService: BasicDbService;
  protected messung: Messung;
  protected messtyp: "SDM";

  constructor(dbService: BasicDbService, messung: Messung, messtyp: "SDM") {
    this.dbService = dbService;
    this.messung = messung;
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
    const messungPair: MessungPair = [
      this.messung.messStelle,
      this.messung.messDatum,
    ];
    const stream = from(
      // step 1: start with latest Messung, later we add an EmptyProtokollDMS
      this.dbService.fetchProtokollForMessung(messungPair, this.messtyp),
    ).pipe(
      // TODO: catchError fehlt!
      startWith(
        createEmptyProtokollSDMOriginal(this.messung.messStelle),
        // This is used if the stream (that starts with from() above) is empty.
        // This element will be skipped (see takeLast(1) below), if the stream yields (at least) one element.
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

      // step 3.1:
      // from the 1 or 2 (regularly 2) elements, we take only the last, because:
      //  in case of 1 element: no difference
      //  in case of 2 elements: the first one was only needed for the "vorherige Messung" values ("previous")
      //   of the second document; so the first element but it is not created as PDF
      takeLast(1),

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

      map<PreviousCurrentSDM, TDocModelSDM>(createDocModelSDM),

      // step 5: create DocDefinition
      map<TDocModelSDM, TDocDefinition>(createDocDefinitionsSDM), // Unterschied zu createPdfReportContentSDM?

      // step 6: save the PDF document to a file
      map<TDocDefinition, PathAndPathFilename>(this.createDocument),
    );

    await stream.forEach((_) => {
      // Do nothing here, just consume the iterator
    });
  }

  private createDocument = async (
    docDef: TDocDefinition, // pass the parameters as pair and not as two positional params, due to the invocation in a pipe
  ): Promise<PathAndPathFilename> => {
    // originally from ~/worker/src/messprotokolle/dms/step6CreatePdfDocument/index.ts

    const messstelle = this.messung.messStelle.toString();
    const messtyp = this.messtyp;
    const messDatum = this.messDatum();
    const messUhrzeit = this.messUhrzeit();

    return await createOneDocument(
      messtyp,
      docDef,
      messstelle,
      messDatum,
      messUhrzeit,
    );
  };

  private messDatum() {
    const timestamp = dayjs(this.messung.messDatum);

    return timestamp.isValid() ? timestamp.format("DD.MM.YYYY") : NOT_AVAILABLE;
  }

  private messUhrzeit() {
    const timestamp = dayjs(this.messung.messDatum);

    return timestamp.isValid()
      ? timestamp.format("HH:mm:ss") // WAS "HH:mm"
      : NOT_AVAILABLE;
  }
}
