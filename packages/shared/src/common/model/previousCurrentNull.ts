import type { ProtokollDMS } from "@packages/shared/db/interfaces/protokollDMS";
import type { ProtokollSDM } from "@packages/shared/db/interfaces/protokollSDM";
import type {
  PairPreviousAndCurrent,
  PreviousCurrent,
} from "../../db/interfaces/previousCurrentNull";

export function combinePreviousAndCurrent<
  T extends ProtokollDMS | ProtokollSDM,
>([previousOrNull, current]: PairPreviousAndCurrent<T>): PreviousCurrent<T> {
  let previous: T | null;
  if (previousOrNull === null) {
    previous = null;
    // console.log("previous is null");
  } else if (previousOrNull.Messstelle !== current.Messstelle) {
    // then we start with Messungen from a different Messstelle,
    // and the first Messung has no 'previous'
    previous = null;
    // console.log(`previous.Messstelle ${previousOrNull.Messstelle} !== current.Messstelle ${current.Messstelle} --> make it null`);
  } else {
    previous = previousOrNull;
    // console.log("previous.Messstelle and current.Messstelle are equal", previousOrNull.Messstelle);
  }

  return {
    current,
    previous,
  };
}
