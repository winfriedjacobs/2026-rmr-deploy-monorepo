import { Save, TriangleAlert, X } from "lucide-react";
import type * as React from "react";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { TableCell } from "~/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import { cn } from "~/lib/utils";

export function ImportErrorActionCell({
  color,
  onToBeIgnoredChanged,
  toBeIgnored,
  countIssues,
  onRequestRowUpdate,
}: {
  color: string;
  onToBeIgnoredChanged: (checked: boolean) => void;
  toBeIgnored: boolean;
  countIssues: number;
  onRequestRowUpdate: () => void;
}) {
  return (
    <TableCell className={`text-center border border-border ${color}`}>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <ImportFehlerButtonWithTooltip toBeIgnored={toBeIgnored} />
        </DropdownMenuTrigger>
        <MyDropdownMenuContent
          countIssues={countIssues}
          checked={toBeIgnored}
          onCheckedChange={onToBeIgnoredChanged}
          onRequestRowUpdate={onRequestRowUpdate}
        />
      </DropdownMenu>
    </TableCell>
  );
}

type ImportFehlerButton = React.ComponentProps<typeof Button> & {
  toBeIgnored: boolean;
};

function ImportFehlerButtonWithTooltip(props: ImportFehlerButton) {
  if (props.toBeIgnored) {
    return (
      <Tooltip>
        <TooltipTrigger render={<ImportFehlerButton {...props} />} />
        <TooltipContent>Diese Datenzeile wird nicht importiert.</TooltipContent>
      </Tooltip>
    );
  }
  return <ImportFehlerButton {...props} />;
}

function ImportFehlerButton(props: ImportFehlerButton) {
  return (
    <Button
      variant="outline"
      {...props}
      className={cn(
        "text-center rounded-full bg-white hover:bg-gray-100 cursor-pointer shadow-xs",
        props.className,
      )}
    >
      {" "}
      {props.toBeIgnored ? (
        <X className="h-4 w-4" />
      ) : (
        <TriangleAlert data-icon="inline-start" />
      )}{" "}
      Import-Fehler
    </Button>
  );
}

function MyDropdownMenuContent(
  // todo: this function could use a better name
  {
    countIssues,
    checked,
    onCheckedChange,
    onRequestRowUpdate,
  }: {
    countIssues: number;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    onRequestRowUpdate: () => void;
  },
) {
  return (
    <DropdownMenuContent className="w-84">
      <div className="px-2 py-1.5 text-sm text-muted-foreground">
        Diese Daten-Zeile enthält {countIssues}{" "}
        {countIssues === 1 ? "Feld, das " : "Felder, die "}
        so nicht importiert werden {countIssues === 1 ? "kann" : "können"} (rot
        gerahmt).
        <br />
        Bitte {countIssues === 1 ? "dies" : "diese"} durch Eingabe korrigieren,
        oder die gesamte Zeile auslassen (=&nbsp;nicht importieren).
      </div>
      <DropdownMenuItem
        className="cursor-pointer"
        disabled={checked}
        onClick={onRequestRowUpdate}
      >
        <Save />
        Änderungen für diese Zeile übernehmen
      </DropdownMenuItem>
      <DropdownMenuCheckboxItem
        className="cursor-pointer"
        checked={checked}
        onCheckedChange={() => {
          onCheckedChange(!checked);
        }}
      >
        Diese Zeile auslassen und nicht importieren
      </DropdownMenuCheckboxItem>
    </DropdownMenuContent>
  );
}
