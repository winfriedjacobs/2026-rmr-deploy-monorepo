import type { NullwerteDMS } from "./nullwerteDMS";
import type { NullwerteSDM } from "./nullwerteSDM";

export interface ObjectWithMessstelle {
  Messstelle: string;
}

export type PairPreviousAndCurrent<T extends ObjectWithMessstelle> = [
  T | null,
  T,
];

export interface BasicPreviousCurrent {
  current: ObjectWithMessstelle;
  previous: ObjectWithMessstelle | null;
}

export interface BasicPreviousCurrentNull extends BasicPreviousCurrent {
  nullwerte?: NullwerteDMS | NullwerteSDM | null; // TODO
}

export interface PreviousCurrent<T extends ObjectWithMessstelle>
  extends BasicPreviousCurrent {
  current: T;
  previous: T | null;
}

export interface PreviousCurrentNull<
  T extends ObjectWithMessstelle,
  TNull extends NullwerteDMS | NullwerteSDM,
> extends PreviousCurrent<T> {
  nullwerte?: TNull | null;
}
