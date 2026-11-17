import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { fetchMesswerteMessstellenForRegionServerFn } from "~/api/listen-messwerte";
import { BasicMessstellenRange } from "~/listen-common/components/BasicMessstellenRange";
import type { SelectionState } from "~/listen-common/interfaces/selectionState";
import { protokollMessstellenKeys } from "~/listen-messwerte/dbCache/queryKeys";

type MesswertMessstellenRangeProps = Pick<
  SelectionState<number>,
  "messtyp" | "region" | "von" | "bis" | "setVon" | "setBis"
>;

export const MesswertMessstellenRange: React.FC<
  MesswertMessstellenRangeProps
> = ({ messtyp, region, von, bis, setVon, setBis }) => {
  const {
    data: messstellen,
    isFetching,
    isPending,
  } = useQuery({
    queryKey: protokollMessstellenKeys.messtyp_region(
      "fetchMesswerteMessstellenForRegionServerFn",
      messtyp,
      region,
    ),
    queryFn: () =>
      fetchMesswerteMessstellenForRegionServerFn({ data: { messtyp, region } }),
    //, enabled: false, // Prevents automatic execution
  });
  return (
    <BasicMessstellenRange
      von={von}
      bis={bis}
      setVon={setVon}
      setBis={setBis}
      messstellen={messstellen}
      isFetching={isFetching}
      isPending={isPending}
    />
  );
};
