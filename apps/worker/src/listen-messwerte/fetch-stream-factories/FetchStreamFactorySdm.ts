import { convertTimestampToLocalForUI } from "@packages/shared/common/convert.ts";
import type { B2_B3_basic } from "@packages/shared/db/interfaces/protokollSDM.ts";
import type { ProtokollSDMOriginal } from "@packages/shared/db/interfaces/protokollSDMOriginal.ts";
import { germanNumberString } from "@/src/utils/formatting";
import { grenzwertUeberschritten } from "~/listen-messwerte/fetch-stream-factories/grenzwertUeberschritten.ts";
import type { ProtokollSDMForReport } from "~/listen-messwerte/types.ts";
import { BerechnungDeltaWerteMesswert_NullwertDMS } from "~/messprotokolle/dms/step4CreateDocModel/domainLogic/calculatedValues.ts";
import { BerechnungDeltaWerteMesswert_NullwertSDM } from "~/messprotokolle/sdm/step4CreateDocModel/domainLogic/calculatedValues.ts";
import { convertToStringOrEmptyString } from "~/utils/convert.ts";
import { BasicFetchStreamFactoryDmsSdm } from "./BasicFetchStreamFactoryDmsSdm.ts";

export class FetchStreamFactorySdm extends BasicFetchStreamFactoryDmsSdm<{
  messwerteOriginal: ProtokollSDMOriginal;
  messwerte: ProtokollSDMForReport;
}> {
  async convertMesswerteForReport(
    original: ProtokollSDMOriginal,
  ): Promise<ProtokollSDMForReport> {
    const B2: B2_B3_basic<number> = {
      A: original.B2_A,
      B: original.B2_B,
      C: original.B2_C,
      D: original.B2_D,
    };

    const nullwertB2: B2_B3_basic<number> = {
      A: original.NullwertB2_A,
      B: original.NullwertB2_B,
      C: original.NullwertB2_C,
      D: original.NullwertB2_D,
    };

    const { elm, deltaBieg, max, min /* , plausibilität */ } =
      BerechnungDeltaWerteMesswert_NullwertSDM(B2, nullwertB2);

    const grenzwertIstUeberschritten = grenzwertUeberschritten({
      min,
      max,
      kriteriumPressung: original.KriteriumPressung,
      kriteriumZerrung: original.KriteriumZerrung,
    });

    const laengsdehnungenAndNullwertLaengsdehnungen_OrNull =
      await this.dbService.fetchLaengsdehnungenAndNullwertLaengsdehnungenFromProtokollDMS(
        original.Messstelle,
        original.MessdatumUhrzeit,
      );

    let vglDms: string;
    if (laengsdehnungenAndNullwertLaengsdehnungen_OrNull === null) {
      vglDms = "";
    } else {
      const { laengsdehnungen, nullwertLaengsdehnungen } =
        laengsdehnungenAndNullwertLaengsdehnungen_OrNull;
      const { elm: elmSDM /* deltaBieg, max, min, plausibilität */ } =
        BerechnungDeltaWerteMesswert_NullwertDMS(
          laengsdehnungen,
          nullwertLaengsdehnungen,
        );
      vglDms = germanNumberString(elmSDM ?? "", 3);
    }

    return {
      Messstelle: original.Messstelle.toString(),

      messdatumUhrzeit: convertTimestampToLocalForUI(
        original.MessdatumUhrzeit,
        false,
      ),

      KriteriumPressung: germanNumberString(original.KriteriumPressung),
      KriteriumZerrung: germanNumberString(original.KriteriumZerrung),

      Bemerkungen: convertToStringOrEmptyString(original.Bemerkungen),
      Wetter: convertToStringOrEmptyString(original.Wetter),

      laengsdehnung: germanNumberString(elm ?? null, 3),
      biegeanteil: germanNumberString(deltaBieg ?? null, 3),
      grenzwertIstUeberschritten,

      vglDms,
    };
  }
}
