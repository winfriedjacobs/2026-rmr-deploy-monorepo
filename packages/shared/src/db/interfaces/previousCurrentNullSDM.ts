import type { NullwerteSDM } from "./nullwerteSDM.ts";
import type {
  PreviousCurrent,
  PreviousCurrentNull,
} from "./previousCurrentNull.ts";
import type { ProtokollSDMForProtocol } from "./protokollSDM.ts";

export type PreviousCurrentSDM = PreviousCurrent<ProtokollSDMForProtocol>;
export type PreviousCurrentNullSDM = PreviousCurrentNull<
  ProtokollSDMForProtocol,
  NullwerteSDM
>;
