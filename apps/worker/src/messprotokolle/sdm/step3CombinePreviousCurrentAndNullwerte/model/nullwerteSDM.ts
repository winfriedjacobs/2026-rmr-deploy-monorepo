import { convertToStringOrEmptyString } from "@apps/worker/utils/convert";
import { convertDateToFormattedString } from "@packages/shared/common/utils/formatDate.ts";
import { NOT_AVAILABLE } from "@packages/shared/constants";
import type {
  NullwerteSDM,
  NullwerteSDMOriginal,
} from "@packages/shared/db/interfaces/nullwerteSDM";

function fixMessdatum(messdatum: string): string {
  // const timestamp = dayjs(messdatum);
  // return timestamp.isValid() ? timestamp.format("DD.MM.YYYY") : NOT_AVAILABLE;
  return convertDateToFormattedString(messdatum, NOT_AVAILABLE, true);
}

export function convertSdmNullwerteForReport(
  nullwerteOriginal: NullwerteSDMOriginal,
): NullwerteSDM {
  if (!nullwerteOriginal) {
    return {};
  }

  return {
    Messstelle: nullwerteOriginal.Messstelle.toString(),
    Messdatum: fixMessdatum(nullwerteOriginal.Messdatum),
    "Mess-Anlass": convertToStringOrEmptyString(
      nullwerteOriginal["Mess-Anlass"],
    ),
    KriteriumPressung: convertToStringOrEmptyString(
      nullwerteOriginal.KriteriumPressung,
    ),
    KriteriumZerrung: convertToStringOrEmptyString(
      nullwerteOriginal.KriteriumZerrung,
    ),
    Temperaturvergleichsstab: convertToStringOrEmptyString(
      nullwerteOriginal.Temperaturvergleichsstab,
    ),
    PositionAMessmarke: convertToStringOrEmptyString(
      nullwerteOriginal.PositionAMessmarke,
    ),
    Bemerkungen: convertToStringOrEmptyString(nullwerteOriginal.Bemerkungen),
    B3: {
      A: convertToStringOrEmptyString(nullwerteOriginal.B3_A),
      B: convertToStringOrEmptyString(nullwerteOriginal.B3_B),
      C: convertToStringOrEmptyString(nullwerteOriginal.B3_C),
      D: convertToStringOrEmptyString(nullwerteOriginal.B3_D),
    },
    B2: {
      A: convertToStringOrEmptyString(nullwerteOriginal.B2_A),
      B: convertToStringOrEmptyString(nullwerteOriginal.B2_B),
      C: convertToStringOrEmptyString(nullwerteOriginal.B2_C),
      D: convertToStringOrEmptyString(nullwerteOriginal.B2_D),
    },
    Wandstaerke: convertToStringOrEmptyString(
      nullwerteOriginal.Wandstaerke || "",
    ),
  };
}
