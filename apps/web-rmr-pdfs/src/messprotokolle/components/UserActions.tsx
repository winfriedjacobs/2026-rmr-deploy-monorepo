import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import {
  type DownloadSubject,
  makeDownloadUrlForMessprotokoll,
} from "@packages/shared/common/paths/download";
import type { MessungPair } from "@packages/shared/common/schemas/dmsSdm";
import { DownloadIcon, Loader2, Trash2, X } from "lucide-react";
import type React from "react";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { BlankoProtokoll } from "~/messprotokolle/components/BlankoProtokoll";
import { downloadFile } from "~/utils/download";
import type { SelectionState } from "../store";

export type UserActionsProps = Pick<
  SelectionState,
  | "messtyp"
  | "region"
  | "numbers"
  | "dictMessungen"
  | "dictPdfOrders"
  | "resetMessungen"
  | "reset"
>;

function cssCursor(disabled: boolean) {
  return disabled ? "" : "cursor-pointer"; // cursor-not-allowed  ??
}

function downloadAll(typ: DmsOrSdm, messungen: MessungPair[]) {
  const downloadSubjects: DownloadSubject[] = messungen.map((messung) =>
    makeDownloadUrlForMessprotokoll(typ, messung),
  );

  downloadSubjects.forEach(([url, downloadFilename], index) => {
    setTimeout(() => {
      downloadFile(url, downloadFilename);
    }, index * 100);
  });
}

export const UserActions: React.FC<UserActionsProps> = ({
  messtyp,
  region,
  numbers,
  dictMessungen,
  dictPdfOrders,
  resetMessungen,
  reset,
}) => {
  const dictPdfOrdersFailed = Object.fromEntries(
    Object.entries(dictPdfOrders).filter(([_, v]) => v === "PROCESSING_FAILED"),
  );
  const dictPdfOrdersNotFailed = Object.fromEntries(
    Object.entries(dictPdfOrders).filter(([_, v]) => v !== "PROCESSING_FAILED"),
  );

  const keysPdfOrdersNotFailed = Object.keys(dictPdfOrdersNotFailed);
  const somePdfsNotYetCreated = keysPdfOrdersNotFailed.length > 0;

  const dictMessungenNotFailed = Object.fromEntries(
    Object.entries(dictMessungen).filter(
      ([k, _]) => !(k in dictPdfOrdersFailed),
    ),
  );

  const messungenNotFailed = Object.values(dictMessungenNotFailed);

  const hasNoSelection = messungenNotFailed.length === 0;
  const hasNoInput = region === null && numbers.length === 0 && hasNoSelection;
  const downloadDisabled = hasNoSelection || somePdfsNotYetCreated;
  const cssCursorDownload = cssCursor(downloadDisabled);
  return (
    <div className="flex flex-col gap-3 text-[17px]">
      <Button
        disabled={downloadDisabled}
        variant="outline"
        className={`justify-start w-full text-[17px] ${cssCursorDownload}`}
        onClick={() => downloadAll(messtyp || "DMS", messungenNotFailed)} // TODO
      >
        {somePdfsNotYetCreated ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <DownloadIcon className="mr-2 h-4 w-4" />
        )}
        Alle downloaden
      </Button>

      <Separator orientation="horizontal" className="v-auto self-stretch" />

      <Button
        disabled={hasNoSelection}
        variant="outline"
        className={`justify-start w-full text-[17px] ${cssCursor(hasNoSelection)}`}
        onClick={() => resetMessungen()}
      >
        <X className="mr-2 h-4 w-4" />
        Auswahl löschen
      </Button>

      <Button
        variant="outline"
        disabled={hasNoInput}
        className={`justify-start w-full text-[17px] ${cssCursor(hasNoInput)}`}
        onClick={() => reset()}
      >
        <Trash2 className="mr-2 h-4 w-4" />
        Alle Eingaben löschen
      </Button>

      {numbers?.length > 0 ? (
        <>
          <Separator orientation="horizontal" className="my-7" />
          <BlankoProtokoll messtyp={messtyp} numbers={numbers} />
        </>
      ) : null}
    </div>
  );
};
