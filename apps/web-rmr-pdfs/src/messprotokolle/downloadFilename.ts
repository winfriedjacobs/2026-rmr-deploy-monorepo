import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";

export function createFileName(
  messtyp: DmsOrSdm | null,
  messstelle: number | string | null,
) {
  // here we don't care if messtyp or messstelle is null, because that case will be handled by the caller
  return `blanko-protokoll-${messtyp}-${messstelle}.pdf`;
}
