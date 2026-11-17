import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { fetchMesswerteDistanzstellenForRegionServerFn } from "~/api/listen-messwerte";
import { BasicDistanzstellenRange } from "~/listen-common/components/BasicDistanzstellenRange";
import type { SelectionState } from "~/listen-common/interfaces/selectionState";
import { protokollMessstellenKeys } from "~/listen-messwerte/dbCache/queryKeys";

type MesswertDistanzstellenRangeProps = Pick<
  SelectionState<string>,
  "messtyp" | "region" | "von" | "bis" | "setVon" | "setBis"
>;

export const MesswertDistanzstellenRange: React.FC<
  MesswertDistanzstellenRangeProps
> = ({ messtyp, region, von, bis, setVon, setBis }) => {
  const {
    data: distanzstellen,
    isFetching,
    isPending,
  } = useQuery({
    queryKey: protokollMessstellenKeys.messtyp_region(
      "fetchMesswerteDistanzstellenForRegionServerFn",
      messtyp,
      region,
    ),
    queryFn: () =>
      fetchMesswerteDistanzstellenForRegionServerFn({ data: { region } }),
    //, enabled: false, // Prevents automatic execution
  });
  return (
    <BasicDistanzstellenRange
      von={von}
      bis={bis}
      setVon={setVon}
      setBis={setBis}
      distanzstellen={distanzstellen}
      isFetching={isFetching}
      isPending={isPending}
    />
  );
};
