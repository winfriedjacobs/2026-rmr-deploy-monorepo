import { convertToStringOrEmptyString } from "@apps/worker/utils/convert";
import { convertDateToFormattedString } from "@packages/shared/common/utils/formatDate";
import { NOT_AVAILABLE } from "@packages/shared/constants";
import type { DistanzstellenRangeWithRegion } from "@packages/shared/db/dbTypes";
import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { fetchNullwerteDistanzStellenForRangeServerFn } from "~/api/listen-nullwerte";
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
import { nullwertMessstellenKeys } from "~/listen-nullwerte/dbCache/queryKeys";

export const SelectedNullwerteDistanz: React.FC<
  DistanzstellenRangeWithRegion
> = (distanzstellenRangeWithRegion) => {
  const { data, isPending, error } = useQuery({
    queryKey: nullwertMessstellenKeys.messtyp_range(
      "fetchNullwerteDistanzStellenForRangeServerFn",
      distanzstellenRangeWithRegion,
    ),
    queryFn: () =>
      fetchNullwerteDistanzStellenForRangeServerFn({
        data: distanzstellenRangeWithRegion,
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
          {["Messstelle", "Messdatum", "km", "Bemerkungen"].map((title) => (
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
            true,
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
