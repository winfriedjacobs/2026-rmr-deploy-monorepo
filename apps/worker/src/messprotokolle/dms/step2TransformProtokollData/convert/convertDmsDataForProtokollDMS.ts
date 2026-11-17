import {
  convertGrad,
  convertPersonalNrToString,
  convertToStringOrEmptyString,
  convertToStringOrNotAvailable,
} from "@apps/worker/utils/convert";
import {
  germanNumberString,
  makeNumberStringWithPromille,
} from "@apps/worker/utils/formatting";
import { convertDateTimeFieldsOfProtokoll } from "@packages/shared/common/convert";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes.ts";
import type { ProtokollDMSForProtocol } from "@packages/shared/db/interfaces/protokollDMS";
import type { BasicProtokollDMSOriginal } from "@packages/shared/db/interfaces/protokollDMSOriginal";
import { BerechnungDeltaWerteMesswert_NullwertDMS } from "../../step4CreateDocModel/domainLogic/calculatedValues";
import { convertLaengsdehnungen, convertUmfangsdehnungen } from "./dehnungen";

export function convertDmsDataForProtokollDMS(
  dms: BasicProtokollDMSOriginal,
  show_NOT_AVAILABLE: boolean = true,
): ProtokollDMSForProtocol {
  const dateTimeValues = convertDateTimeFieldsOfProtokoll(
    dms,
    show_NOT_AVAILABLE,
  );
  const { biegeanteil_promille, laengsdehnung_promille, plausibilität } =
    calculatedValuesDMS(
      [
        dms.Laengsdehnung1,
        dms.Laengsdehnung2,
        dms.Laengsdehnung3,
        dms.Laengsdehnung4,
      ],
      [
        dms.NullwertLaengsdehnung1,
        dms.NullwertLaengsdehnung2,
        dms.NullwertLaengsdehnung3,
        dms.NullwertLaengsdehnung4,
      ],
    );

  return {
    ...dateTimeValues,
    Messstelle: dms.Messstelle.toString(),
    PersonalNr: convertPersonalNrToString(dms.PersonalNr, show_NOT_AVAILABLE),
    Wetter: show_NOT_AVAILABLE
      ? convertToStringOrNotAvailable(dms.Wetter)
      : convertToStringOrEmptyString(dms.Wetter),

    // Temperatur: convertToStringOrEmptyString(dms.Temperatur),
    Temperatur: germanNumberString(dms.Temperatur, 1), // TODO

    // Leitungsdruck: roundTo2DecimalsOrNotAvailable(dms.Leitungsdruck),
    Leitungsdruck: germanNumberString(dms.Leitungsdruck, 2), // todo: not rounded!

    Bemerkungen: convertToStringOrEmptyString(dms.Bemerkungen),
    Laengsdehnung: convertLaengsdehnungen([
      dms.Laengsdehnung1,
      dms.Laengsdehnung2,
      dms.Laengsdehnung3,
      dms.Laengsdehnung4,
    ]),
    Umfangsdehnung: convertUmfangsdehnungen(
      dms.Umfangsdehnung1,
      dms.Umfangsdehnung4,
    ),
    IsowertLaengsdehnung: convertLaengsdehnungen([
      dms.IsowertLaengsdehnung1,
      dms.IsowertLaengsdehnung2,
      dms.IsowertLaengsdehnung3,
      dms.IsowertLaengsdehnung4,
    ]),
    IsowertUmfangsdehnung: convertUmfangsdehnungen(
      dms.IsowertUmfangsdehnung1,
      dms.IsowertUmfangsdehnung4,
    ),
    "Mess-Anlass": convertToStringOrEmptyString(dms["Mess-Anlass"]),
    KriteriumPressung: makeNumberStringWithPromille(dms.KriteriumPressung),
    KriteriumZerrung: makeNumberStringWithPromille(dms.KriteriumZerrung),
    Grad: convertGrad([dms.Grad1, dms.Grad2, dms.Grad3, dms.Grad4]),
    NullwertLaengsdehnung: convertLaengsdehnungen([
      dms.NullwertLaengsdehnung1,
      dms.NullwertLaengsdehnung2,
      dms.NullwertLaengsdehnung3,
      dms.NullwertLaengsdehnung4,
    ]),
    NullwertUmfangsdehnung: convertUmfangsdehnungen(
      dms.NullwertUmfangsdehnung1,
      dms.NullwertUmfangsdehnung4,
    ),
    NullwertBemerkungen: convertToStringOrEmptyString(dms.NullwertBemerkungen),
    Berechnet_Alt_MaximaleLaengsdehnung: convertToStringOrEmptyString(
      dms.Berechnet_Alt_MaximaleLaengsdehnung,
    ),
    Berechnet_Alt_Maximalwert: convertToStringOrEmptyString(
      dms.Berechnet_Alt_Maximalwert,
    ),
    Berechnet_Alt_Minimalwert: convertToStringOrEmptyString(
      dms.Berechnet_Alt_Minimalwert,
    ),
    Berechnet_Alt_Delta: convertToStringOrEmptyString(dms.Berechnet_Alt_Delta),
    Berechnet_Alt_Plausibilität: convertToStringOrEmptyString(
      dms.Berechnet_Alt_Plausibilität,
    ),

    biegeanteil_promille,
    laengsdehnung_promille,
    plausibilität,
  };
}

function calculatedValuesDMS(
  laengsdehnung: Quadrupel<number | null>,
  nullwertLaengsdehnung: Quadrupel<number | null>,
) {
  const { elm, deltaBieg, /* max, min, */ plausibilität } =
    BerechnungDeltaWerteMesswert_NullwertDMS(
      laengsdehnung,
      nullwertLaengsdehnung,
    );

  const biegeanteil_promille =
    makeNumberStringWithPromille(deltaBieg ?? null) ?? "";
  const laengsdehnung_promille =
    makeNumberStringWithPromille(elm ?? null) ?? "";
  const plausibilität_string = `${plausibilität ?? ""}`;

  return {
    biegeanteil_promille,
    laengsdehnung_promille,
    plausibilität: plausibilität_string,
  };
}
