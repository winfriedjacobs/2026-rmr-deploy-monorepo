import { createFileRoute } from "@tanstack/react-router";
import _ from "lodash";
import { Info, Upload, X } from "lucide-react";
import { useState } from "react";
import { Main } from "~/common/components/wrappers/Main";
import { Page } from "~/common/components/wrappers/Page";
import { PageHeadline } from "~/common/components/wrappers/PageHeadline";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Table, TableCell, TableRow } from "~/components/ui/table";
import { CardLegende } from "~/messkoffer/components/cardLegende";
import { ImportDialogInnerContent } from "~/messkoffer/components/importDialogInnerContent";
import { MesskofferDataTable } from "~/messkoffer/components/messkofferDataTable";
import { useMesskofferDataTableStore } from "~/messkoffer/components/messkofferDataTable/store/store";
import { MesskofferDateiUpload } from "~/messkoffer/components/messkofferDateiUpload";
import {
  importRowIsImportable,
  makeImportRow,
} from "~/messkoffer/importToDb/runImport";
import type { ImportableState, ImportRow } from "~/messkoffer/importToDb/types";

export const Route = createFileRoute("/_authenticated/messkoffer")({
  component: MesskofferPage,
});

function MesskofferPage() {
  const {
    rows,
    // errors,
    // fixedErrorRows,
    // ignoredErrorRows,
    reset,
    // setRows,
    // setErrors,
    // updateIgnoredErrorRows,
    // onRequestRowUpdate,
  } = useMesskofferDataTableStore();

  const [uploadKey, setUploadKey] = useState(0);

  const handleReset = () => {
    reset(); // reset the store
    setUploadKey((prev) => prev + 1); // reset the MesskofferDateiUpload sub component
  };

  const showMessdaten = rows.length > 0;

  return (
    <Page>
      <PageHeadline>Messkoffer</PageHeadline>

      <Main>
        <div className="flex flex-col gap-8">
          <div className="flex flex-row gap-8">
            <Card className="shadow-md w-160 flex-none gap-0">
              <CardHeader className="py-4 border-b mb-4">
                <CardTitle className="text-xl">
                  Datei mit Messkofferdaten importieren
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-2 flex flex-row items-start justify-center gap-8 font-narrow">
                <MesskofferDateiUpload key={uploadKey} />
              </CardContent>
            </Card>
            {showMessdaten && <CardLegende />}
          </div>

          {showMessdaten && (
            <Card className="shadow-md w-full">
              <DataCardHeader handleReset={handleReset} />
              <CardContent>
                <MesskofferDataTable />
              </CardContent>
            </Card>
          )}
        </div>
      </Main>
    </Page>
  );
}

function ImportAbbrechenButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="secondary" onClick={onClick}>
      <X />
      Import abbrechen
    </Button>
  );
}

function ImportierenButton({
  reduced,
  handleReset,
}: {
  reduced: Record<ImportableState, ImportRow[]>;
  handleReset: () => void;
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleImport = () => {
    setIsDialogOpen(true);
  };

  const finishImport = () => {
    setIsDialogOpen(false);
    handleReset();
  };

  const canNotImport =
    (reduced.IMPORTABLE?.length ?? 0) +
      (reduced.IMPORTABLE_REPLACE?.length ?? 0) ===
      0 || (reduced.NOT_IMPORTABLE?.length ?? 0) > 0;

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger
        disabled={canNotImport}
        render={<Button onClick={handleImport} />}
      >
        <Upload />
        Importieren
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg p-0" showCloseButton={false}>
        <DialogHeader className="px-4 py-4 border-b-2   bg-gray-100">
          <DialogTitle className="text-xl">Import Dialog</DialogTitle>
        </DialogHeader>
        <ImportDialogInnerContent
          reduced={reduced}
          setIsDialogOpen={setIsDialogOpen}
          finishImport={finishImport}
        />
      </DialogContent>
    </Dialog>
  );
}

function DataCardHeader({ handleReset }: { handleReset: () => void }) {
  const { rows, errors, fixedErrorRows, ignoredErrorRows } =
    useMesskofferDataTableStore();

  const reduced = _.zip(rows, errors, fixedErrorRows, ignoredErrorRows)
    .map(makeImportRow)
    // .map((importRow) => [importRowIsImportable(importRow)])
    .map((importRow) => [importRowIsImportable(importRow), importRow])
    // .find(([isImportable]) => isImportable === "NOT_IMPORTABLE");
    .reduce(
      (acc, pair) => {
        const [isImportable, importRow] = pair as [ImportableState, ImportRow];
        if (!acc[isImportable]) {
          acc[isImportable] = [];
        }
        acc[isImportable].push(importRow);
        return acc;
      },
      {} as Record<ImportableState, ImportRow[]>,
    );

  console.log("reduced", reduced);

  return (
    <CardHeader className="py-4 border-b mb-4">
      <div className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl">Vorschau der Messdaten</CardTitle>
        <div className="flex items-center gap-4">
          <span className="italic flex items-center gap-2">
            Zum Importieren müssen alle Zeilen entweder weiss, grün oder grau
            sein.
          </span>

          <Popover>
            <PopoverTrigger
              openOnHover
              className="cursor-pointer inline-flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <Info className="w-6 h-6" />
            </PopoverTrigger>
            <PopoverContent side="bottom" align="end" className="w-125 p-4">
              <PopoverHeader className="mb-2">
                <PopoverTitle className="text-base font-semibold">
                  Übersicht der Zeilen
                </PopoverTitle>
              </PopoverHeader>
              <InfoImprtableStatus reduced={reduced} />
            </PopoverContent>
          </Popover>

          <ImportAbbrechenButton onClick={handleReset} />
          <ImportierenButton reduced={reduced} handleReset={handleReset} />
        </div>
      </div>
    </CardHeader>
  );
}

function InfoImprtableStatus({
  reduced,
}: {
  reduced: Record<ImportableState, ImportRow[]>;
}) {
  return (
    <Table>
      <TableRow>
        <TableCell>
          <div className="w-6 h-3 bg-white border border-gray-400 shrink-0" />
          <div className="w-6 h-3 bg-green-200  shrink-0" />
        </TableCell>
        <TableCell>Importierbare Zeilen:</TableCell>
        <TableCell>{reduced.IMPORTABLE?.length ?? 0} Zeilen</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <div className="w-6 h-6 bg-green-200 rounded shrink-0" />
        </TableCell>
        <TableCell>
          Importierbare Zeilen, die vorhandene Werte <br />
          in der Datenbank ersetzen:
        </TableCell>
        <TableCell>{reduced.IMPORTABLE_REPLACE?.length ?? 0} Zeilen</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <div className="w-6 h-6 bg-gray-300 rounded shrink-0" />
        </TableCell>
        <TableCell>Zeilen die beim Import ausgelassen werden:</TableCell>
        <TableCell>{reduced.OMITTED?.length ?? 0} Zeilen</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <div className="w-6 h-2 bg-red-300  shrink-0" />
          <div className="w-6 h-2 bg-violet-300  shrink-0" />
          <div className="w-6 h-2 bg-yellow-300  shrink-0" />
        </TableCell>
        <TableCell>Nicht importierbare Zeilen:</TableCell>
        <TableCell>{reduced.NOT_IMPORTABLE?.length ?? 0} Zeilen</TableCell>
      </TableRow>
    </Table>
  );
}
