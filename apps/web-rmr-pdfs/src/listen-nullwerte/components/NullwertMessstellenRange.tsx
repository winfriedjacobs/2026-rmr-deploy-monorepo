import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { fetchNullwerteMessstellenForRegionServerFn } from "~/api/listen-nullwerte";
import { BasicMessstellenRange } from "~/listen-common/components/BasicMessstellenRange";
import type { SelectionState } from "~/listen-common/interfaces/selectionState";
import { nullwertMessstellenKeys } from "~/listen-nullwerte/dbCache/queryKeys";

type NullwertMessstellenRangeProps = Pick<
  SelectionState<number>,
  "messtyp" | "region" | "von" | "bis" | "setVon" | "setBis"
>;

export const NullwertMessstellenRange: React.FC<
  NullwertMessstellenRangeProps
> = ({ messtyp, region, von, bis, setVon, setBis }) => {
  const {
    data: messstellen,
    isFetching,
    isPending,
  } = useQuery({
    queryKey: nullwertMessstellenKeys.messtyp_region(
      "fetchNullwerteMessstellenForRegionServerFn",
      messtyp,
      region,
    ),
    queryFn: () =>
      fetchNullwerteMessstellenForRegionServerFn({ data: { messtyp, region } }),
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
