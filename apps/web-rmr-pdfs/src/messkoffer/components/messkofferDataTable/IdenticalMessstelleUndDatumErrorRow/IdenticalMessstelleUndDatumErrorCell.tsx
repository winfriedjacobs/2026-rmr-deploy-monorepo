import { convertTimestampToLocalForUI } from "@packages/shared/common/convert";
import type { ProtokollDMS } from "@packages/shared/db/interfaces/protokollDMS";
import { type ComponentProps, useEffect, useState } from "react";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import { cn } from "~/lib/utils";
import { ImportStatusIcon } from "~/messkoffer/components/atoms/ImportStatusIcon";
import { keysAndHeadersOfMesskofferImportDataSchema } from "~/messkoffer/components/messkofferDataTable/constants";
import type { ImportOmitOrNull } from "~/messkoffer/typesAndSchemas/ImportOmitOrNull";
import type { IdenticalMessstelleUndDatumError } from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

const importColor = "bg-green-100";
const importColorHead = "bg-green-200";
const omitColor = "bg-gray-100";
const omitColorHead = "bg-gray-200";

export function IdenticalMessstelleUndDatumErrorCell({
  color,
  importData,
  error,
  onToBeIgnoredChanged,
  toBeIgnored,
}: {
  color: string;
  importData: MesskofferImportData;
  error: IdenticalMessstelleUndDatumError;
  onToBeIgnoredChanged: (newValue: ImportOmitOrNull) => void;
  toBeIgnored: ImportOmitOrNull;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <TableCell className={`text-center border border-border ${color}`}>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger
          render={
            <IdenticalMessstelleUndDatumErrorButton toBeIgnored={toBeIgnored} />
          }
        />
        <MyDialogContent
          importData={importData}
          error={error}
          toBeIgnored={toBeIgnored}
          onToBeIgnoredChanged={onToBeIgnoredChanged}
          isOpen={isOpen}
        />
      </Dialog>
    </TableCell>
  );
}

type IdenticalMessstelleUndDatumErrorButtonProps = ComponentProps<
  typeof Button
> & {
  toBeIgnored: ImportOmitOrNull;
};

function IdenticalMessstelleUndDatumErrorButton(
  props: IdenticalMessstelleUndDatumErrorButtonProps,
) {
  if (props.toBeIgnored === "IMPORT") {
    return (
      <Tooltip>
        <TooltipTrigger render={<MyButton {...props} />} />
        <TooltipContent>
          Diese Datenzeile wird importiert und ersetzt den entsprechenden
          vorhandenen Eintrag.
        </TooltipContent>
      </Tooltip>
    );
  }
  if (props.toBeIgnored === "OMIT") {
    return (
      <Tooltip>
        <TooltipTrigger render={<MyButton {...props} />} />
        <TooltipContent>Diese Datenzeile wird nicht importiert.</TooltipContent>
      </Tooltip>
    );
  }

  return <MyButton {...props} />;
}

function MyDialogContent({
  importData,
  error,
  onToBeIgnoredChanged,
  toBeIgnored,
  isOpen,
}: {
  importData: MesskofferImportData;
  error: IdenticalMessstelleUndDatumError;
  onToBeIgnoredChanged: (newValue: ImportOmitOrNull) => void;
  toBeIgnored: ImportOmitOrNull;
  isOpen: boolean;
}) {
  const { identicalMessstellenAndMessdatumUhrzeit } = error;
  const [action, setAction] = useState<ImportOmitOrNull>(toBeIgnored);

  useEffect(() => {
    if (isOpen && toBeIgnored) {
      setAction(toBeIgnored);
    }
  }, [isOpen, toBeIgnored]);

  return (
    <DialogContent className="max-w-[75vw] sm:max-w-250 h-[75vh] flex flex-col">
      <DialogHeader>
        <DialogTitle>Messung vorhanden</DialogTitle>
        <DialogDescription>
          <p>
            Für diese Messstelle und dieses Datum ist bereits ein Eintrag in der
            Datenbank vorhanden (auf die Minute genau identisch).
          </p>
          <strong>Bitte wählen Sie aus:</strong>
          <ol
            type="a"
            className="list-[lower-alpha] list-inside space-y-1 marker:font-bold"
          >
            <li>
              <strong>Importieren:</strong> Diese Messung wird in die Datenbank
              importiert und ersetzt den entsprechenden vorhandenen Eintrag.
            </li>
            <li>
              <strong>Vorhandenen Datensatz behalten:</strong> Diese Messung
              wird ignoriert und nicht in die Datenbank importiert.
            </li>
          </ol>
        </DialogDescription>
      </DialogHeader>

      <MyTable
        importData={importData}
        identicalMessstellenAndMessdatumUhrzeit={
          identicalMessstellenAndMessdatumUhrzeit
        }
        action={action}
        setAction={setAction}
      />

      <DialogFooter className="sm:justify-center">
        <DialogClose
          disabled={action === toBeIgnored}
          render={
            <Button
              variant={action === null ? "outline" : "default"}
              className={action === null ? "" : "bg-blue-600 hover:bg-blue-700"}
            />
          }
          onClick={() => onToBeIgnoredChanged(action)}
        >
          Auswahl übernehmen
        </DialogClose>
        <DialogClose render={<Button variant="outline" />}>
          Abbrechen
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  );
}

function MyTable({
  importData,
  identicalMessstellenAndMessdatumUhrzeit,
  action,
  setAction,
}: {
  importData: MesskofferImportData;
  identicalMessstellenAndMessdatumUhrzeit: ProtokollDMS;
  action: ImportOmitOrNull;
  setAction: (val: ImportOmitOrNull) => void;
}) {
  return (
    <Table
      className="w-full"
      containerClassName="rounded-md border overflow-auto flex-1 min-h-0"
    >
      <TableHeader className="sticky top-0 bg-popover z-10 [&_th]:sticky [&_th]:top-0">
        <TableRow className="border-b bg-muted/50">
          <TableHead className="px-4 py-2 text-left font-medium bg-popover">
            Feldname
          </TableHead>
          <TableHead
            className={cn(
              "px-4 py-2 text-left font-medium bg-popover",
              action === "IMPORT" && importColorHead,
            )}
          >
            Import-Datensatz
          </TableHead>
          <TableHead
            className={cn(
              "px-4 py-2 text-left font-medium bg-popover",
              action === "OMIT" && omitColorHead,
            )}
          >
            Vorhandener Datensatz (Datenbank)
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Object.values(keysAndHeadersOfMesskofferImportDataSchema).map(
          ([key, header]) => (
            <TableRow key={key} className="border-b last:border-0">
              <TableCell className="px-4 py-2 font-medium">{header}</TableCell>
              <TableCell
                className={`px-4 py-2 ${action === "IMPORT" ? importColor : ""}`}
              >
                {fixContent(importData[key as keyof MesskofferImportData])}
              </TableCell>
              <TableCell
                className={`px-4 py-2 ${action === "OMIT" ? omitColor : ""}`}
              >
                {fixContent(
                  identicalMessstellenAndMessdatumUhrzeit[
                    key as keyof ProtokollDMS
                  ],
                )}
              </TableCell>
            </TableRow>
          ),
        )}
      </TableBody>
      <TableFooter className="sticky bottom-0 bg-popover z-10 [&_td]:sticky [&_td]:bottom-0">
        <TableRow>
          <TableCell className="px-4 py-2 font-medium bg-popover" />
          <TableCell
            className={cn(
              "px-4 py-2 font-medium bg-popover",
              action === "IMPORT" && importColor,
            )}
          >
            <Button
              variant={action === "IMPORT" ? "default" : "outline"}
              onClick={() => setAction(action === "IMPORT" ? null : "IMPORT")}
            >
              Importieren
            </Button>
          </TableCell>
          <TableCell
            className={cn(
              "px-4 py-2 font-medium bg-popover",
              action === "OMIT" && omitColor,
            )}
          >
            <Button
              variant={action === "OMIT" ? "default" : "outline"}
              onClick={() => setAction(action === "OMIT" ? null : "OMIT")}
            >
              Vorhandenen Datensatz behalten
            </Button>
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

// biome-ignore lint/suspicious/noExplicitAny: contentValue is expected to be a string, number or Date
function fixContent(contentValue: any) {
  if (contentValue === null || contentValue === undefined) {
    return "";
  }
  if (typeof contentValue === "string" || typeof contentValue === "number") {
    return contentValue.toString();
  }
  try {
    return convertTimestampToLocalForUI(contentValue);
  } catch (_error) {
    return "???";
  }
}

function MyButton(props: IdenticalMessstelleUndDatumErrorButtonProps) {
  return (
    <Button
      variant="outline"
      {...props}
      className={cn(
        "text-center rounded-full bg-white hover:bg-gray-100 cursor-pointer shadow-xs",
        props.className,
        props.toBeIgnored === "IMPORT" ? "bg-green-200" : "",
      )}
    >
      <ImportStatusIcon toBeIgnored={props.toBeIgnored} /> Messung vorhanden
    </Button>
  );
}
