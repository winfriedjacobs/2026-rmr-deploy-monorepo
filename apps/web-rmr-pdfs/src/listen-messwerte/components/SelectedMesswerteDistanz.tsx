import { convertToStringOrEmptyString } from "@apps/worker/utils/convert";
import { convertDateToFormattedString } from "@packages/shared/common/utils/formatDate";
import { NOT_AVAILABLE } from "@packages/shared/constants";
import type { DistanzstellenRangeWithRegionAndFromDate } from "@packages/shared/db/dbTypes";
import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { fetchMesswerteDistanzStellenForRangeServerFn } from "~/api/listen-messwerte";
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

export const SelectedMesswerteDistanz: React.FC<
  DistanzstellenRangeWithRegionAndFromDate
> = (distanzstellenRangeWithRegionAndFromDate) => {
  const { data, isPending, error } = useQuery({
    queryKey: protokollMessstellenKeys.messtyp_range(
      "fetchMesswerteDistanzStellenForRangeServerFn",
      distanzstellenRangeWithRegionAndFromDate,
    ),
    queryFn: () =>
      fetchMesswerteDistanzStellenForRangeServerFn({
        data: distanzstellenRangeWithRegionAndFromDate,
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
          {["Messstelle", "Datum", "km", "Bemerkungen"].map((title) => (
            <TableHead
              key={title}
              className={`font-bold ${title !== "Bemerkungen" ? "text-center" : ""}`}
            >
              {title}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((row, index) => {
          const datumValue = convertDateToFormattedString(
            row.Datum,
            NOT_AVAILABLE,
            false,
          );
          return (
            <TableRow key={`${row.Messstelle}-${row.Datum || "xxx"}-${index}`}>
              <TableCell className="text-center">{row.Messstelle}</TableCell>
              <TableCell className="text-center">{datumValue}</TableCell>
              <TableCell className="text-center">
                {convertToStringOrEmptyString(row.Kilometer)}
              </TableCell>
              <TableCell className="whitespace-normal wrap-break-words">
                {row.Bemerkungen}
              </TableCell>
            </TableRow>
          );
        })}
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
