import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import type { UPDATE_TYPE } from "~/queues/queue1-update-all-pdfs/interfaces";

export interface Queue2Payload {
  dmsOrSdm: DmsOrSdm;
  messstelle: number;
  updateType: UPDATE_TYPE;
}
