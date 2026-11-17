import type React from "react";
import { stringFilterForNumbers } from "~/common/components/select-value/filter";
import { SelectValueDropdown } from "~/common/components/select-value/SelectValueDropdown";
import type { SelectionState } from "~/listen-common/interfaces/selectionState";

type BasicMessstellenRangeProps = Pick<
  SelectionState<number>,
  "von" | "bis" | "setVon" | "setBis"
> & {
  messstellen: number[] | null | undefined;
  isFetching?: boolean;
  isPending?: boolean;
};
export const BasicMessstellenRange: React.FC<BasicMessstellenRangeProps> = ({
  von,
  bis,
  setVon,
  setBis,
  messstellen,
  isFetching,
  isPending,
}) => {
  const messstelleVonOrZero = von ?? 0;
  const messstellenVon = messstellen ?? [];
  const messstellenBis = (messstellen ?? []).filter(
    (m) => m >= messstelleVonOrZero,
  );
  return (
    <div className="pt-2 flex flex-row items-start justify-center gap-8 font-narrow">
      <SelectValueDropdown<number>
        label="von"
        selected={von ? [von] : []}
        onSelect={(num) => {
          setVon(num);
        }}
        availableValues={messstellenVon}
        width="w-30"
        emptyText={isFetching ? "Fetching" : isPending ? "Pending" : "---"}
        filter={stringFilterForNumbers}
      />

      <SelectValueDropdown<number>
        label="bis"
        selected={bis ? [bis] : []}
        onSelect={(num) => {
          setBis(num);
        }}
        availableValues={messstellenBis}
        width="w-30"
        emptyText={isFetching ? "Fetching" : isPending ? "Pending" : "---"}
        filter={stringFilterForNumbers}
      />
    </div>
  );
};
