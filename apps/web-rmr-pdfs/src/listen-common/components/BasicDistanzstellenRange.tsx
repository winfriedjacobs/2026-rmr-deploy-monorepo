import type React from "react";
import { stringFilter } from "~/common/components/select-value/filter";
import { SelectValueDropdown } from "~/common/components/select-value/SelectValueDropdown";
import type { SelectionState } from "~/listen-common/interfaces/selectionState";

type BasicDistanzstellenRangeProps = Pick<
  SelectionState<string>,
  "von" | "bis" | "setVon" | "setBis"
> & {
  distanzstellen: string[] | null | undefined;
  isFetching?: boolean;
  isPending?: boolean;
};

export const BasicDistanzstellenRange: React.FC<
  BasicDistanzstellenRangeProps
> = ({ von, bis, setVon, setBis, distanzstellen, isFetching, isPending }) => {
  const distanzstellenVonOrZero = von ?? ""; // "" interpreted as "zero"(=start of the list)
  const distanzstellenVon = distanzstellen ?? [];
  const distanzstellenBis = (distanzstellen ?? []).filter(
    (m) => m >= distanzstellenVonOrZero,
  );

  return (
    <div className="pt-2 flex flex-row items-start justify-center gap-8 font-narrow">
      <SelectValueDropdown<string>
        label="von"
        selected={von ? [von] : []}
        onSelect={(value) => {
          setVon(value);
        }}
        availableValues={distanzstellenVon}
        width="w-45"
        emptyText={isFetching ? "Fetching" : isPending ? "Pending" : "---"}
        filter={stringFilter}
      />

      <SelectValueDropdown<string>
        label="bis"
        selected={bis ? [bis] : []}
        onSelect={(num) => {
          setBis(num);
        }}
        availableValues={distanzstellenBis}
        width="w-45"
        emptyText={isFetching ? "Fetching" : isPending ? "Pending" : "---"}
        filter={stringFilter}
      />
    </div>
  );
};
