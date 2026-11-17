import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";

export const protokollMessungenKeys = {
  messtyp: (messtyp: DmsOrSdm) => [BASIS, messtyp],

  messtyp_messstelle: (
    nameQueryFn: string,
    messtyp: DmsOrSdm,
    messstelle: number,
  ) => [nameQueryFn, messtyp, "messstelle", messstelle],
};
