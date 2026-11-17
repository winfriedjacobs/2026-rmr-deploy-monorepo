import { useMutation } from "@tanstack/react-query";
import _ from "lodash";
import { Check, Loader2, Upload, X } from "lucide-react";
import { useState } from "react";
import { serverFnReplaceDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit } from "~/api/messkoffer";
import { Button } from "~/components/ui/button";
import { OverviewTable } from "~/messkoffer/components/importDialogInnerContent/overviewTable";
import type { ImportableState, ImportRow } from "~/messkoffer/importToDb/types";
// import { waitSeconds } from "~/utils/waitSeconds";

export function ImportDialogInnerContent({
  reduced,
  setIsDialogOpen,
  finishImport,
}: {
  reduced: Record<ImportableState, ImportRow[]>;
  setIsDialogOpen: (open: boolean) => void;
  finishImport: () => void;
}) {
  const [progress, setProgress] = useState<
    ["PENDING" | "FINISHED", number] | null
  >(null);

  const runImport = async () => {
    for await (const statusStep of runImportInSteps(reduced)) {
      setProgress(statusStep); // Maximizes user visibility into progress
    }
  };

  const { mutate, isPending } = useMutation({
    mutationFn: runImport,
  });

  return (
    <div className="p-4">
      <OverviewTable reduced={reduced} />

      {progress !== null && (
        <div className="mt-7.5 mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-1.5 text-sm font-medium text-blue-900">
            {progress[0] === "PENDING" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Import läuft...: </span>
              </>
            ) : (
              <>
                <Check className="h-4 w-4 text-green-600" />
                <span>Import abgeschlossen: </span>
              </>
            )}
            <span className="font-semibold">
              Zeile {progress[1]} von insgesamt {countImportable(reduced)}
            </span>
          </div>
        </div>
      )}
      {importIsFinished(reduced, progress) ? (
        <div className="flex justify-end">
          <Button disabled={isPending} onClick={() => finishImport()}>
            {isPending ? <Loader2 className="animate-spin" /> : <X />}
            Schließen
          </Button>
        </div>
      ) : (
        <div className="flex justify-end">
          <Button disabled={isPending} onClick={() => mutate(/*reduced*/)}>
            {isPending ? <Loader2 className="animate-spin" /> : <Upload />}
            Import starten
          </Button>
          &nbsp; &nbsp;
          <Button
            disabled={isPending}
            variant="secondary"
            onClick={() => setIsDialogOpen(false)}
          >
            <X />
            Nicht importieren
          </Button>
        </div>
      )}
    </div>
  );
}

async function* runImportInSteps(
  reduced: Record<ImportableState, ImportRow[]>,
) {
  console.log("Import started", reduced);
  // alert("Import started");

  let counter: number = 0;
  for await (const [status, _elem] of iterateReduced(reduced)) {
    if (status === "PENDING") {
      counter++;
    }
    // yield [status, elem];
    yield [status, counter];
  }

  console.log("Import finished", reduced);
}

// function and parameter need better names ("iterateReduced", "reduced")
async function* iterateReduced(reduced: Record<ImportableState, ImportRow[]>) {
  for (const elem of reduced.IMPORTABLE_REPLACE ?? []) {
    if (_.isNil(elem.row)) {
      continue;
    }
    yield ["PENDING", elem];
    const successfullyReplaced =
      await serverFnReplaceDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(
        {
          data: elem.row,
        },
      );
    console.log("successfullyDeleted", successfullyReplaced);
    if (!successfullyReplaced) {
      continue;
    }
    // await waitSeconds(1);
    yield ["FINISHED", elem];
    // await waitSeconds(1);
  }
  for (const elem of reduced.IMPORTABLE ?? []) {
    if (_.isNil(elem.row)) {
      continue;
    }
    yield ["PENDING", elem];
    // although we do not want to "replace" the row, but just "insert" it, we use the same function
    // because we already checked that there is no identical messstelle and messdatumUhrzeit
    // so it does not hurt to try to delete an identical element (because there is not identical element)
    // This way, we can do without implementing another function.
    const successfullyReplaced =
      await serverFnReplaceDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(
        {
          data: elem.row,
        },
      );
    console.log("successfullyDeleted", successfullyReplaced);
    if (!successfullyReplaced) {
      continue;
    }
    // await waitSeconds(1);
    yield ["FINISHED", elem];
    // await waitSeconds(1);
  }
}

function countImportable(reduced: Record<ImportableState, ImportRow[]>) {
  return (
    (reduced.IMPORTABLE ?? []).length +
    (reduced.IMPORTABLE_REPLACE ?? []).length
  );
}

function importIsFinished(
  reduced: Record<ImportableState, ImportRow[]>,
  current: ["PENDING" | "FINISHED", number] | null,
) {
  if (current === null) {
    return false;
  }
  const [pendingOrFinished, count] = current;
  if (pendingOrFinished === "PENDING") {
    return false;
  }
  return countImportable(reduced) === count;
}
