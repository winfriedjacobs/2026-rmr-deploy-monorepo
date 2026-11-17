import { convertToStringOrEmptyString } from "@apps/worker/utils/convert";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import type {
  TLaengsdehnung,
  TUmfangsdehnung,
} from "@packages/shared/db/interfaces/protokollDMS.ts";

export function convertLaengsdehnungen(
  laengsdehnungen: Quadrupel<number | null>,
): TLaengsdehnung {
  const [laengsdehnung1, laengsdehnung2, laengsdehnung3, laengsdehnung4] =
    laengsdehnungen;
  return [
    convertToStringOrEmptyString(laengsdehnung1),
    convertToStringOrEmptyString(laengsdehnung2),
    convertToStringOrEmptyString(laengsdehnung3),
    convertToStringOrEmptyString(laengsdehnung4),
  ];
}

export function convertUmfangsdehnungen(
  umfangsdehnung1: number | null | undefined,
  umfangsdehnung4: number | null | undefined,
): TUmfangsdehnung {
  return [
    convertToStringOrEmptyString(umfangsdehnung1),
    null,
    null,
    convertToStringOrEmptyString(umfangsdehnung4),
  ];
}
