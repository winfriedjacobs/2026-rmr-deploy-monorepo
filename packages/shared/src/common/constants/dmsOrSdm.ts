export const DMS_SDM = ["DMS", "SDM"] as const;
export const DMS_SDM_DISTANZ = [...DMS_SDM, "Distanz"] as const;
export type DmsOrSdm = (typeof DMS_SDM)[number];
export type DmsOrSdmOrDistanz = (typeof DMS_SDM_DISTANZ)[number];
