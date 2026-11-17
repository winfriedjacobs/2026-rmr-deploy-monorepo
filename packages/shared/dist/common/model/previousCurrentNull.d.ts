import type { ProtokollDMS } from "@packages/shared/db/interfaces/protokollDMS";
import type { ProtokollSDM } from "@packages/shared/db/interfaces/protokollSDM";
import type { PairPreviousAndCurrent, PreviousCurrent } from "../../db/interfaces/previousCurrentNull";
export declare function combinePreviousAndCurrent<T extends ProtokollDMS | ProtokollSDM>([previousOrNull, current]: PairPreviousAndCurrent<T>): PreviousCurrent<T>;
