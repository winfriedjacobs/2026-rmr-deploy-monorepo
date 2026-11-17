import { convertDateToFormattedString } from "@packages/shared/common/utils/formatDate";
import { NOT_AVAILABLE } from "@packages/shared/constants";
import type { MessstellenRangeWithRegionAndFromDate } from "@packages/shared/db/dbTypes";
import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { fetchMesswerteMessstellenForRangeServerFn } from "~/api/listen-messwerte";
import { LoadingData } from "~/common/components/atoms/LoadingData";
import { LoadingError } from "~/common/components/molecules/LoadingError";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { protokollMessstellenKeys } from "~/listen-messwerte/dbCache/queryKeys";

export const SelectedMesswerteDmsOrSdm: React.FC<
  MessstellenRangeWithRegionAndFromDate
> = (messstellenRangeWithRegionAndFromDate) => {
  const { data, isPending, error } = useQuery({
    queryKey: protokollMessstellenKeys.messtyp_range(
      "fetchMesswerteMessstellenForRangeServerFn",
      messstellenRangeWithRegionAndFromDate,
    ),
    queryFn: () =>
      fetchMesswerteMessstellenForRangeServerFn({
        data: messstellenRangeWithRegionAndFromDate,
      }),
  });

  if (isPending) {
    return <LoadingData />;
  }

  if (error) {
    return <LoadingError message={error.message} />;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {["Messstelle", "MessdatumUhrzeit", "Mess-Anlass", "Bemerkungen"].map(
            (title) => (
              <TableHead
                key={title}
                className={`font-bold ${["Messstelle", "MessdatumUhrzeit"].includes(title) ? "text-center" : ""}`}
              >
                {title}
              </TableHead>
            ),
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((row, index) => (
          <TableRow key={`${row.Messstelle}-${row.Messdatum}-${index}`}>
            <TableCell className="text-center">{row.Messstelle}</TableCell>
            <TableCell className="text-center">
              {convertDateToFormattedString(
                row.MessdatumUhrzeit,
                NOT_AVAILABLE,
                false,
              )}
            </TableCell>
            <TableCell>{row["Mess-Anlass"]}</TableCell>
            <TableCell className="whitespace-normal wrap-break-words">
              {row.Bemerkungen}
            </TableCell>
          </TableRow>
        ))}
        {data?.length === 0 && (
          <TableRow>
            <TableCell colSpan={4} className="text-center">
              Keine Daten gefunden
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};
