import {
  convertGrad,
  convertToStringOrEmptyString,
} from "@apps/worker/utils/convert";
import { convertDateToFormattedString } from "@packages/shared/common/utils/formatDate.ts";
import { NOT_AVAILABLE } from "@packages/shared/constants";
import type {
  NullwerteDMS,
  NullwerteDMSOriginal,
} from "@packages/shared/db/interfaces/nullwerteDMS";
import {
  convertLaengsdehnungen,
  convertUmfangsdehnungen,
} from "../../step2TransformProtokollData/convert/dehnungen";

function fixMessdatum(messdatum: string): string {
  // const timestamp = dayjs(messdatum);
  // return timestamp.isValid() ? timestamp.format("DD.MM.YYYY") : NOT_AVAILABLE;
  return convertDateToFormattedString(messdatum, NOT_AVAILABLE, true);
}

export function convertDmsNullwerteForReport(
  nullwerteOriginal: NullwerteDMSOriginal | undefined | null,
): NullwerteDMS {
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
    Grad: convertGrad([
      nullwerteOriginal.Grad1,
      nullwerteOriginal.Grad2,
      nullwerteOriginal.Grad3,
      nullwerteOriginal.Grad4,
    ]),
    Laengsdehnung: convertLaengsdehnungen([
      nullwerteOriginal.Laengsdehnung1,
      nullwerteOriginal.Laengsdehnung2,
      nullwerteOriginal.Laengsdehnung3,
      nullwerteOriginal.Laengsdehnung4,
    ]),
    Umfangsdehnung: convertUmfangsdehnungen(
      nullwerteOriginal.Umfangsdehnung1,
      nullwerteOriginal.Umfangsdehnung4,
    ),
    Bemerkungen: convertToStringOrEmptyString(nullwerteOriginal.Bemerkungen),
    Wandstaerke: convertToStringOrEmptyString(nullwerteOriginal.Wandstaerke),
  };
}
