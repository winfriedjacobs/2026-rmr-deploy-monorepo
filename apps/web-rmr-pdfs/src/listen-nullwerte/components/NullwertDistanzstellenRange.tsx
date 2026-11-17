import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { fetchNullwerteDistanzstellenForRegionServerFn } from "~/api/listen-nullwerte";
import { BasicDistanzstellenRange } from "~/listen-common/components/BasicDistanzstellenRange";
import type { SelectionState } from "~/listen-common/interfaces/selectionState";
import { nullwertMessstellenKeys } from "~/listen-nullwerte/dbCache/queryKeys";

type NullwertDistanzstellenRangeProps = Pick<
  SelectionState<string>,
  "region" | "von" | "bis" | "setVon" | "setBis"
>;

export const NullwertDistanzstellenRange: React.FC<
  NullwertDistanzstellenRangeProps
> = ({ region, von, bis, setVon, setBis }) => {
  const messtyp = "Distanz"; //  hier immer
  const {
    data: distanzstellen,
    isFetching,
    isPending,
  } = useQuery({
    queryKey: nullwertMessstellenKeys.messtyp_region(
      "fetchNullwerteDistanzstellenForRegionServerFn",
      messtyp,
      region,
    ),
    queryFn: () =>
      fetchNullwerteDistanzstellenForRegionServerFn({ data: { region } }),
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
