import { combinePreviousAndCurrent } from "@packages/shared/common/model/previousCurrentNull.ts";
import type { BasicDbService } from "@packages/shared/db/basicDbService.ts";
import type { PairPreviousAndCurrent } from "@packages/shared/db/interfaces/previousCurrentNull.ts";
import type {
  PreviousCurrentDMS,
  PreviousCurrentNullDMS,
} from "@packages/shared/db/interfaces/previousCurrentNullDMS.ts";
import type {
  ProtokollDMSForProtocol,
  TLaengsdehnungWithNulls,
  TUmfangsdehnungWithNulls,
} from "@packages/shared/db/interfaces/protokollDMS.ts";
import {
  type BasicProtokollDMSOriginal,
  createEmptyProtokollDMSOriginal,
} from "@packages/shared/db/interfaces/protokollDMSOriginal.ts";
import { first, from } from "ix/asynciterable";
import {
  endWith,
  map,
  pairwise,
  startWith,
  takeLast,
} from "ix/asynciterable/operators";
import { createOneDocumentAsBuffer } from "~/messprotokolle/create-pdf-stream-factories/createPdfDocument";
import { createDocDefinitionsDMS } from "~/messprotokolle/create-pdf-stream-factories/docDefinitions/dms/model.ts";
import { convertDmsDataForProtokollDMS } from "~/messprotokolle/dms/step2TransformProtokollData/convert/convertDmsDataForProtokollDMS.ts";
import { addNullwerteDMS } from "~/messprotokolle/dms/step3CombinePreviousCurrentAndNullwerte/model/previousCurrentNull.ts";
import type { TDocModelDMS } from "~/messprotokolle/dms/step4CreateDocModel/interfaces/docModel.ts";
import { empty_dms_messwerte_set } from "~/messprotokolle/dms/step4CreateDocModel/model/pcnToDocModelTranslator.ts";
import { convertToStringOrEmptyString } from "~/utils/convert.ts";
import { createDocModelDMS } from "../dms/step4CreateDocModel/model/docModel";
import type { TDocDefinition } from "../dms/step5RenderDocDefinition/interfaces/docDefinition";

export class EmptyMessprotokollFactoryDms {
  protected dbService: BasicDbService;
  protected messtyp: "DMS";
  protected messStelle: number;

  constructor(dbService: BasicDbService, messStelle: number, messtyp: "DMS") {
    this.dbService = dbService;
    this.messtyp = messtyp;
    this.messStelle = messStelle;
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

  public runStream() {
    const stream = from(
      // step 1: start with latest Messung, later we add an EmptyProtokollDMS
      this.dbService.fetchLatestProtokollForMessstelle(
        this.messStelle,
        this.messtyp,
      ),
    ).pipe(
      // TODO: catchError fehlt!

      startWith(
        createEmptyProtokollDMSOriginal(this.messStelle),
        // This is used if the stream (that starts with from() above) is empty.
        // This element will be skipped (see takeLast(1) below), if the stream yields (at least) one element
      ),
      endWith(
        createEmptyProtokollDMSOriginal(this.messStelle),
        // append an empty object that stands for the current Messung/measurement = a new , still empty Messung/measurement
      ),

      // step 2
      map<BasicProtokollDMSOriginal, ProtokollDMSForProtocol>((original) =>
        convertDmsDataForProtokollDMS(original, false),
      ),

      // step 3: combine previous, current and nullwerte objects
      pairwise(),

      map<PairPreviousAndCurrent<ProtokollDMSForProtocol>, PreviousCurrentDMS>(
        combinePreviousAndCurrent<ProtokollDMSForProtocol>,
      ),

      map<PreviousCurrentDMS, PreviousCurrentNullDMS>(
        (pcn: PreviousCurrentDMS) => addNullwerteDMS(pcn, this.dbService),
      ),

      // step 3.1:
      // from the 1 or 2 (regularly 2) elements, we take only the last, because:
      //  in case of 1 element: no difference
      //  in case of 2 elements: the first one was only needed for the "vorherige Messung" values ("previous")
      //   of the second document; so the first element but it is not created as PDF
      takeLast(1),

      map<PreviousCurrentNullDMS, PreviousCurrentNullDMS>(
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

      map<PreviousCurrentNullDMS, TDocModelDMS>(createDocModelDMS),

      // step 5: create DocDefinition
      map<TDocModelDMS, TDocDefinition>(createDocDefinitionsDMS), // Unterschied zu createPdfReportContentDMS?

      // step 6: stream the PDF document from a buffer
      map<TDocDefinition, Buffer>(createOneDocumentAsBuffer),
    );

    return first(stream);
  }
}

function copyTheValuesFromNullwerte(
  original: PreviousCurrentNullDMS,
): PreviousCurrentNullDMS {
  const emptyMesswerte = empty_dms_messwerte_set();

  const emptyLaengsdehnung: TLaengsdehnungWithNulls =
    emptyMesswerte.laengsdehnung;
  const emptyUmfangsdehnung: TUmfangsdehnungWithNulls =
    emptyMesswerte.umfangsdehnung;

  original.current.NullwertMessdatum = convertToStringOrEmptyString(
    original.nullwerte?.Messdatum,
  );
  original.current.NullwertBemerkungen = convertToStringOrEmptyString(
    original.nullwerte?.Bemerkungen,
  );

  original.current.NullwertLaengsdehnung =
    original.nullwerte?.Laengsdehnung ?? emptyLaengsdehnung;
  original.current.NullwertUmfangsdehnung =
    original.nullwerte?.Umfangsdehnung ?? emptyUmfangsdehnung;

  return original;
}
