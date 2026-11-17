import { convertDateToFormattedString } from "@packages/shared/common/utils/formatDate";
import { NOT_AVAILABLE } from "@packages/shared/constants";
import type { MessstellenRangeWithRegion } from "@packages/shared/db/dbTypes";
import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { fetchNullwerteMessstellenForRangeServerFn } from "~/api/listen-nullwerte";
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

export const SelectedNullwerteDmsOrSdm: React.FC<MessstellenRangeWithRegion> = (
  messstellenRangeWithRegion,
) => {
  const { data, isPending, error } = useQuery({
    queryKey: nullwertMessstellenKeys.messtyp_range(
      "fetchNullwerteMessstellenForRangeServerFn",
      messstellenRangeWithRegion,
    ),
    queryFn: () =>
      fetchNullwerteMessstellenForRangeServerFn({
        data: messstellenRangeWithRegion,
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
          {["Messstelle", "Messdatum", "Mess-Anlass", "Bemerkungen"].map(
            (title) => (
              <TableHead
                key={title}
                className={`font-bold ${["Messstelle", "Messdatum"].includes(title) ? "text-center" : ""}`}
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
              {convertDateToFormattedString(row.Messdatum, NOT_AVAILABLE, true)}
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
