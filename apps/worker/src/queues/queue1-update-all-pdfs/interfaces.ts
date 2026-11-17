import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";

export type UPDATE_TYPE = "recreate-all" | "add-missing";

export interface Queue1Payload {
  updateType: UPDATE_TYPE;
  dmsOrSdm: DmsOrSdm;
}
