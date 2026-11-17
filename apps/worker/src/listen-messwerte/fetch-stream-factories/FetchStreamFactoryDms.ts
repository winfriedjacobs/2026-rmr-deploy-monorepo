import { convertTimestampToLocalForUI } from "@packages/shared/common/convert.ts";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes.ts";
import type { ProtokollDMSOriginal } from "@packages/shared/db/interfaces/protokollDMSOriginal.ts";
import { germanNumberString } from "@/src/utils/formatting";
import { grenzwertUeberschritten } from "~/listen-messwerte/fetch-stream-factories/grenzwertUeberschritten.ts";
import type { ProtokollDMSForReport } from "~/listen-messwerte/types.ts";
import { BerechnungDeltaWerteMesswert_NullwertDMS } from "~/messprotokolle/dms/step4CreateDocModel/domainLogic/calculatedValues.ts";
import { BerechnungDeltaWerteMesswert_NullwertSDM } from "~/messprotokolle/sdm/step4CreateDocModel/domainLogic/calculatedValues.ts";
import { convertToStringOrEmptyString } from "~/utils/convert.ts";
import { BasicFetchStreamFactoryDmsSdm } from "./BasicFetchStreamFactoryDmsSdm.ts";

export class FetchStreamFactoryDms extends BasicFetchStreamFactoryDmsSdm<{
  messwerteOriginal: ProtokollDMSOriginal;
  messwerte: ProtokollDMSForReport;
}> {
  async convertMesswerteForReport(
    original: ProtokollDMSOriginal,
  ): Promise<ProtokollDMSForReport> {
    const laengsdehnungen: Quadrupel<number | null> = [
      original.Laengsdehnung1,
      original.Laengsdehnung2,
      original.Laengsdehnung3,
      original.Laengsdehnung4,
    ];

    const nullwertLaengsdehnungen: Quadrupel<number | null> = [
      original.NullwertLaengsdehnung1,
      original.NullwertLaengsdehnung2,
      original.NullwertLaengsdehnung3,
      original.NullwertLaengsdehnung4,
    ];

    const { elm, deltaBieg, max, min /* , plausibilität */ } =
      BerechnungDeltaWerteMesswert_NullwertDMS(
        laengsdehnungen,
        nullwertLaengsdehnungen,
      );

    const grenzwertIstUeberschritten = grenzwertUeberschritten({
      min,
      max,
      kriteriumPressung: original.KriteriumPressung,
      kriteriumZerrung: original.KriteriumZerrung,
    });

    const b2AndNullwerteB2_OrNull =
      await this.dbService.fetchB2AndNullwerteB2FromProtokollSDM(
        original.Messstelle,
        original.MessdatumUhrzeit,
      );

    let vglSdm: string;
    if (b2AndNullwerteB2_OrNull === null) {
      vglSdm = "";
    } else {
      const { B2, nullwerteB2 } = b2AndNullwerteB2_OrNull;
      const {
        elm: elmSDM,
        // max, min , deltaBieg, plausibilität,
      } = BerechnungDeltaWerteMesswert_NullwertSDM(B2, nullwerteB2);

      vglSdm = germanNumberString(elmSDM ?? "", 3);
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

      vglSdm,
    };
  }
}
