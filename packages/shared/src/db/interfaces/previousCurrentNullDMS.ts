import type { NullwerteDMS } from "./nullwerteDMS.ts";
import type {
  PreviousCurrent,
  PreviousCurrentNull,
} from "./previousCurrentNull.ts";
import type { ProtokollDMSForProtocol } from "./protokollDMS.ts";

export type PreviousCurrentDMS = PreviousCurrent<ProtokollDMSForProtocol>;
export type PreviousCurrentNullDMS = PreviousCurrentNull<
  ProtokollDMSForProtocol,
  NullwerteDMS
>;
