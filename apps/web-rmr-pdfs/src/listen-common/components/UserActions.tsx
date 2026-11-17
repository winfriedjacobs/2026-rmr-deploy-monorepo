import type {
  PayloadListeMesswerte,
  PayloadListeNullwerte,
} from "@apps/worker/queues/queue3-create-pdf/interfaces";
import {
  makeDownloadUrlForListeMesswerte,
  makeDownloadUrlForListeNullwerte,
} from "@packages/shared/common/paths/download";
import { useMutation } from "@tanstack/react-query";
import _ from "lodash";
import { DownloadIcon, FileText, Loader2, Trash2, X } from "lucide-react";
import React from "react";
import { addJobToQueue3ServerFn } from "~/api/queue3";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import type { SelectionState } from "~/listen-common/interfaces/selectionState";
import { downloadFile, showFile } from "~/utils/download";

type UserActionsProps = Pick<
  SelectionState<number>,
  | "messtyp"
  | "region"
  | "von"
  | "bis"
  | "fromDate"
  | "withWeginformation"
  | "resetAuswahl"
  | "reset"
> & {
  nullwerteOrMesswerte: "nullwerte" | "messwerte";
  payloadType: "PayloadListeMesswerte" | "PayloadListeNullwerte";
};

async function createPdfDocument(
  payload: PayloadListeNullwerte | PayloadListeMesswerte,
) {
  return await addJobToQueue3ServerFn({ data: payload });
}

export const UserActions: React.FC<UserActionsProps> = ({
  nullwerteOrMesswerte,
  messtyp,
  region,
  von,
  bis,
  fromDate,
  withWeginformation,
  resetAuswahl,
  reset,
  payloadType,
}) => {
  const [lastClicked, setLastClicked] = React.useState<string | null>(null);
  const {
    mutateAsync,
    data: _data,
    isPending,
    error: _error,
  } = useMutation({
    mutationFn: async (
      payload: PayloadListeNullwerte | PayloadListeMesswerte,
    ) => {
      return await createPdfDocument(payload);
    },
  });

  const hasNoSelection = _.isNil(von) && _.isNil(bis) && _.isNil(fromDate);
  const hasNoInput = region === null && hasNoSelection;
  const payload: PayloadListeNullwerte | PayloadListeMesswerte = {
    typ: payloadType,
    payload: {
      messtyp,
      region,
      von,
      bis,
      fromDate: fromDate ?? "",
      withWeginformation,
    },
  };

  return (
    <div className="flex flex-col gap-3 text-[17px]">
      <Button
        disabled={hasNoSelection || isPending}
        variant="outline"
        className="justify-start w-full text-[17px]"
        onClick={async () => {
          const makeDownloadUrl =
            nullwerteOrMesswerte === "nullwerte"
              ? makeDownloadUrlForListeNullwerte
              : nullwerteOrMesswerte === "messwerte"
                ? makeDownloadUrlForListeMesswerte
                : () => {
                    alert("can not create download link");
                    return ["", ""];
                  };

          setLastClicked("showFile");
          await mutateAsync(payload);
          const [url, _filename] = makeDownloadUrl(payload.payload);
          showFile(url);
        }}
      >
        {isPending && lastClicked === "showFile" ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <FileText className="mr-2 h-4 w-4" />
        )}
        Liste als PDF anzeigen
      </Button>
      <Button
        disabled={hasNoSelection || isPending}
        variant="outline"
        className="justify-start w-full text-[17px]"
        onClick={async () => {
          const makeDownloadUrl =
            nullwerteOrMesswerte === "nullwerte"
              ? makeDownloadUrlForListeNullwerte
              : nullwerteOrMesswerte === "messwerte"
                ? makeDownloadUrlForListeMesswerte
                : () => alert("can not create download link");

          setLastClicked("downloadFile");
          await mutateAsync(payload);
          const [url, filename] = makeDownloadUrl(payload.payload);
          downloadFile(url, filename);
        }}
      >
        {isPending && lastClicked === "downloadFile" ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <DownloadIcon className="mr-2 h-4 w-4" />
        )}
        Liste als PDF downloaden
      </Button>
      <Separator orientation="horizontal" className="v-auto self-stretch" />
      <Button
        disabled={hasNoSelection}
        variant="outline"
        className="justify-start w-full text-[17px]"
        onClick={() => resetAuswahl()}
      >
        <X className="mr-2 h-4 w-4" />
        Auswahl löschen
      </Button>
      <Button
        variant="outline"
        disabled={hasNoInput}
        className="justify-start w-full text-[17px]"
        onClick={() => reset()}
      >
        <Trash2 className="mr-2 h-4 w-4" />
        Alle Eingaben löschen
      </Button>
    </div>
  );
};
