import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { fetchProtokolleMessstellenForRegionServerFn } from "~/api/messprotokolle";
import { stringFilterForNumbers } from "~/common/components/select-value/filter";
import { SelectValue } from "~/common/components/select-value/SelectValue";
import { protokollMessstellenKeys } from "~/listen-messwerte/dbCache/queryKeys";
import type { SelectionState } from "../store";

type MessstellenProps = Pick<
  SelectionState,
  "messtyp" | "region" | "numbers" | "setNumber"
>;

export const Messstellen: React.FC<MessstellenProps> = ({
  messtyp,
  region,
  numbers,
  setNumber,
}) => {
  const { data, isFetching, isPending } = useQuery({
    queryKey: protokollMessstellenKeys.messtyp_region(
      "fetchProtokolleMessstellenForRegionServerFn",
      messtyp,
      region,
    ),
    queryFn: () =>
      fetchProtokolleMessstellenForRegionServerFn({
        data: { messtyp, region },
      }),
    //, enabled: false, // Prevents automatic execution
  });
  return (
    <SelectValue<number>
      label="Messstelle"
      selected={numbers}
      onSelect={(num) => {
        setNumber(null); // to scroll to the top (this is a hack...)
        setTimeout(() => setNumber(num), 1);
      }}
      availableValues={data ?? []}
      width="w-30"
      emptyText={
        isFetching
          ? "Fetching"
          : isPending
            ? "Pending"
            : "Keine Messstelle zur Auswahl."
      }
      filter={stringFilterForNumbers}
    />
  );
};
