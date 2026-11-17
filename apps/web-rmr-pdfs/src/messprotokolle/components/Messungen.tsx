import { convertTimestampToLocalForUI } from "@packages/shared/common/convert";
import { containsMessungPair } from "@packages/shared/common/domainLogic/dmsSdm";
import type { MessungPair } from "@packages/shared/common/schemas/dmsSdm";
import { useQuery } from "@tanstack/react-query";
import _ from "lodash";
import type React from "react";
import { fetchMessungenServerFn } from "~/api/messprotokolle";
import { stringFilter } from "~/common/components/select-value/filter";
import { SelectValue } from "~/common/components/select-value/SelectValue";
import { MessstellenBadge } from "~/messprotokolle/components/atoms/MessstellenBadge";
import { protokollMessungenKeys } from "~/messprotokolle/dbCache/queryKeys";
import type { SelectionState } from "../store";

type MessungenProps = Pick<
  SelectionState,
  "messtyp" | "dictMessungen" | "numbers" | "toggleMessung"
>;

export const Messungen: React.FC<MessungenProps> = ({
  messtyp,
  dictMessungen,
  numbers,
  toggleMessung,
}) => {
  const [messstelle] = numbers;
  const messungen = Object.values(dictMessungen);

  const { data, isFetching, isPending } = useQuery({
    queryKey: protokollMessungenKeys.messtyp_messstelle(
      "fetchMessungenServerFn",
      messtyp,
      messstelle,
    ),
    queryFn: () => fetchMessungenServerFn({ data: { messtyp, messstelle } }),
    //, enabled: false, // Prevents automatic execution
  });

  return (
    <SelectValue<MessungPair>
      label={
        <span>
          Messungen
          {_.isNil(messstelle) ? (
            ""
          ) : (
            <span>
              {" "}
              von <MessstellenBadge number={messstelle} />
            </span>
          )}
        </span>
      }
      selected={messungen}
      onSelect={toggleMessung}
      availableValues={data ?? []} // TODO: Messung <-> MessungPair
      width="w-60"
      emptyText={
        isFetching
          ? "Fetching"
          : isPending
            ? "Pending"
            : "Keine Messung zur Auswahl."
      }
      filter={stringFilter}
      extractValue={(messung) => convertTimestampToLocalForUI(messung[1])}
      listContains={containsMessungPair}
    />
  );
};
