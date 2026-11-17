// noinspection JSNonASCIINames, NonAsciiCharacters

import {
  germanNumberString,
  makeNumberStringWithPromille,
} from "@apps/worker/src/utils/formatting";
import {
  convertPersonalNrToString,
  convertToStringOrEmptyString,
  convertToStringOrNotAvailable,
} from "@apps/worker/utils/convert";
import { convertDateTimeFieldsOfProtokoll } from "@packages/shared/common/convert";
import type {
  B2_B3_basic,
  ProtokollSDMForProtocol,
} from "@packages/shared/db/interfaces/protokollSDM";
import type { BasicProtokollSDMOriginal } from "@packages/shared/db/interfaces/protokollSDMOriginal";
import _ from "lodash";
import { BerechnungDeltaWerteMesswert_NullwertSDM } from "~/messprotokolle/sdm/step4CreateDocModel/domainLogic/calculatedValues.ts";

// todo: maybe later used (see "roundTo2DecimalsOrNotAvailable" in comment below
// function roundTo2DecimalsOrNotAvailable(
//   num: number | string | null | undefined,
// ): string {
//   return roundToXDecimalsOrNotAvailable(num, 2);
// }

export function convertSdmDataForProtocol(
  sdm: BasicProtokollSDMOriginal,
  show_NOT_AVAILABLE: boolean = true,
): ProtokollSDMForProtocol {
  const dateTimeValues = convertDateTimeFieldsOfProtokoll(
    sdm,
    show_NOT_AVAILABLE,
  );

  const { biegeanteil_promille, laengsdehnung_promille, plausibilität } =
    calculatedValuesSDM(
      {
        A: sdm.B2_A,
        B: sdm.B2_B,
        C: sdm.B2_C,
        D: sdm.B2_D,
      },
      {
        A: sdm.NullwertB2_A,
        B: sdm.NullwertB2_B,
        C: sdm.NullwertB2_C,
        D: sdm.NullwertB2_D,
      },
    );

  // todo: change the PDF render function so it accepts a string (and we can use "roundAndFormatToXDecimals()")
  return {
    ...dateTimeValues,
    Messstelle: sdm.Messstelle.toString(),
    PersonalNr: convertPersonalNrToString(sdm.PersonalNr, show_NOT_AVAILABLE),
    Wetter: show_NOT_AVAILABLE
      ? convertToStringOrNotAvailable(sdm.Wetter)
      : convertToStringOrEmptyString(sdm.Wetter),

    // Temperatur: convertToStringOrEmptyString(dms.Temperatur),
    Temperatur: germanNumberString(sdm.Temperatur, 1), // TODO

    Bemerkungen: convertToStringOrEmptyString(sdm.Bemerkungen),

    B3: {
      A: convertToStringOrEmptyString(sdm.B3_A),
      B: convertToStringOrEmptyString(sdm.B3_B),
      C: convertToStringOrEmptyString(sdm.B3_C),
      D: convertToStringOrEmptyString(sdm.B3_D),
    },
    B2: {
      A: convertToStringOrEmptyString(sdm.B2_A),
      B: convertToStringOrEmptyString(sdm.B2_B),
      C: convertToStringOrEmptyString(sdm.B2_C),
      D: convertToStringOrEmptyString(sdm.B2_D),
    },

    "Mess-Anlass": convertToStringOrEmptyString(sdm["Mess-Anlass"]),
    KriteriumPressung: makeNumberStringWithPromille(sdm.KriteriumPressung),
    KriteriumZerrung: makeNumberStringWithPromille(sdm.KriteriumZerrung),
    Temperaturvergleichsstab: convertToStringOrEmptyString(
      sdm.Temperaturvergleichsstab,
    ),
    PositionAMessmarke: convertToStringOrEmptyString(sdm.PositionAMessmarke),

    NullwertB3: {
      A: convertToStringOrEmptyString(sdm.NullwertB3_A),
      B: convertToStringOrEmptyString(sdm.NullwertB3_B),
      C: convertToStringOrEmptyString(sdm.NullwertB3_C),
      D: convertToStringOrEmptyString(sdm.NullwertB3_D),
    },
    NullwertB2: {
      A: convertToStringOrEmptyString(sdm.NullwertB2_A),
      B: convertToStringOrEmptyString(sdm.NullwertB2_B),
      C: convertToStringOrEmptyString(sdm.NullwertB2_C),
      D: convertToStringOrEmptyString(sdm.NullwertB2_D),
    },
    NullwertBemerkungen: convertToStringOrEmptyString(sdm.NullwertBemerkungen),
    Berechnet_Alt_MaximaleLaengsdehnung: convertToStringOrEmptyString(
      sdm.Berechnet_Alt_MaximaleLaengsdehnung,
    ),
    Berechnet_Alt_Maximalwert: convertToStringOrEmptyString(
      sdm.Berechnet_Alt_Maximalwert,
    ),
    Berechnet_Alt_Minimalwert: convertToStringOrEmptyString(
      sdm.Berechnet_Alt_Minimalwert,
    ),
    Berechnet_Alt_Delta: convertToStringOrEmptyString(sdm.Berechnet_Alt_Delta),
    Berechnet_Alt_Plausibilität: convertToStringOrEmptyString(
      sdm.Berechnet_Alt_Plausibilität,
    ),

    biegeanteil_promille,
    laengsdehnung_promille,
    plausibilität,
  };
}

function calculatedValuesSDM(
  B2: B2_B3_basic<number | null>,
  NullwertB2: B2_B3_basic<number | null>,
) {
  const {
    deltaBieg: biegeanteil_promille_raw,
    elm: laengsdehnung_promille_raw,
    // max, min,
    plausibilität,
  } = BerechnungDeltaWerteMesswert_NullwertSDM(B2, NullwertB2);

  const laengsdehnung_promille: string = _.isNil(laengsdehnung_promille_raw)
    ? ""
    : makeNumberStringWithPromille(laengsdehnung_promille_raw);

  const biegeanteil_promille: string = _.isNil(biegeanteil_promille_raw)
    ? ""
    : makeNumberStringWithPromille(biegeanteil_promille_raw);

  const plausibilität_string = _.isNil(plausibilität) ? "" : `${plausibilität}`;

  return {
    biegeanteil_promille,
    laengsdehnung_promille,
    plausibilität: plausibilität_string,
  };
}
