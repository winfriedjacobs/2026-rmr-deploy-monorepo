import { combinePreviousAndCurrent } from "@packages/shared/common/model/previousCurrentNull.ts";
import type {
  Messung,
  MessungPair,
} from "@packages/shared/common/schemas/dmsSdm.ts";
import { NOT_AVAILABLE } from "@packages/shared/constants.ts";
import type { BasicDbService } from "@packages/shared/db/basicDbService.ts";
import type { PairPreviousAndCurrent } from "@packages/shared/db/interfaces/previousCurrentNull.ts";
import type { PreviousCurrentDMS } from "@packages/shared/db/interfaces/previousCurrentNullDMS.ts";
import type {
  ProtokollDMS,
  ProtokollDMSForProtocol,
} from "@packages/shared/db/interfaces/protokollDMS.ts";
import type { BasicProtokollDMSOriginal } from "@packages/shared/db/interfaces/protokollDMSOriginal.ts";
import dayjs from "dayjs";
import { from } from "ix/asynciterable";
import { map, pairwise, startWith, takeLast } from "ix/asynciterable/operators";
import { createDocDefinitionsDMS } from "~/messprotokolle/create-pdf-stream-factories/docDefinitions/dms/model.ts";
import { convertDmsDataForProtokollDMS } from "~/messprotokolle/dms/step2TransformProtokollData/convert/convertDmsDataForProtokollDMS.ts";
import type { TDocModelDMS } from "~/messprotokolle/dms/step4CreateDocModel/interfaces/docModel.ts";
import { createDocModelDMS } from "../dms/step4CreateDocModel/model/docModel";
import type { TDocDefinition } from "../dms/step5RenderDocDefinition/interfaces/docDefinition";
import {
  createOneDocument,
  type PathAndPathFilename,
} from "./createPdfDocument";

export class MessprotokollFactoryDms {
  protected dbService: BasicDbService;
  protected messung: Messung;
  protected messtyp: "DMS";

  constructor(
    dbService: BasicDbService,
    messung: Messung,
    messtyp: "DMS" = "DMS",
  ) {
    this.dbService = dbService;
    this.messung = messung;
    this.messtyp = messtyp;
  }

  public async runStream() {
    const messungPair: MessungPair = [
      this.messung.messStelle,
      this.messung.messDatum,
    ];
    const stream = from(
      // step 1: fetch ProtokollDM objects from database
      this.dbService.fetchProtokollForMessung(messungPair, this.messtyp),
    ).pipe(
      // TODO: catchError fehlt!

      // step 2

      map<BasicProtokollDMSOriginal, ProtokollDMSForProtocol>((original) =>
        convertDmsDataForProtokollDMS(original, true),
      ),

      // step 3: combine previous, current and nullwerte objects
      startWith(null), // for pairwise (next operator), so the first pair has "null" as its first element (= the "previous" element)
      pairwise(),

      map<PairPreviousAndCurrent<ProtokollDMS>, PreviousCurrentDMS>(
        combinePreviousAndCurrent<ProtokollDMS>,
      ),

      // Es hat sich herausgestellt, dass wir die Nullwerte in dieser Klasse nicht benötigen,
      //  weil wir die entsprechenden "Nullwert"-Werte aus current verwenden
      //
      // Also obsolet:
      // map<PreviousCurrentDMS, PreviousCurrentNullDMS>(
      //   (pcn: PreviousCurrentDMS) => addNullwerteDMS(pcn, this.dbService),
      // ),

      // step 3.1:
      // from the 1 or 2 (regularly 2) elements, we take only the last, because:
      //  in case of 1 element: no difference
      //  in case of 2 elements: the first one was only needed for the "vorherige Messung" values ("previous")
      //   of the second document; so the first element but it is not created as PDF
      takeLast(1),

      // step 3.2: [omitted because we now want to overwrite an existing document)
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

      map<PreviousCurrentDMS, TDocModelDMS>(createDocModelDMS),

      // step 5: create DocDefinition
      map<TDocModelDMS, TDocDefinition>(createDocDefinitionsDMS), // Unterschied zu createPdfReportContentDMS?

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
