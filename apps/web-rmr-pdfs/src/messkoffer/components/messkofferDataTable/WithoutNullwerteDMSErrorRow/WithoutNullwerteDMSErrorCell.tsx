import type { ComponentProps } from "react";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { TableCell } from "~/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import { cn } from "~/lib/utils";
import { ImportStatusIcon } from "~/messkoffer/components/atoms/ImportStatusIcon";
import type { ImportOmitOrNull } from "~/messkoffer/typesAndSchemas/ImportOmitOrNull";

export function WithoutNullwerteDMSErrorCell({
  color,
  onToBeIgnoredChanged,
  toBeIgnored,
}: {
  color: string;
  onToBeIgnoredChanged: (checked: boolean) => void;
  toBeIgnored: ImportOmitOrNull;
}) {
  return (
    <TableCell className={`text-center border border-border ${color}`}>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <ImportFehlerButtonWithTooltip toBeIgnored={toBeIgnored} />
        </DropdownMenuTrigger>
        <MyDropdownMenuContent
          checked={toBeIgnored === "OMIT"}
          onCheckedChange={onToBeIgnoredChanged}
        />
      </DropdownMenu>
    </TableCell>
  );
}

type ImportFehlerButtonProps = ComponentProps<typeof Button> & {
  toBeIgnored: ImportOmitOrNull;
};

function ImportFehlerButtonWithTooltip(props: ImportFehlerButtonProps) {
  if (props.toBeIgnored === "OMIT") {
    return (
      <Tooltip>
        <TooltipTrigger render={<ImportFehlerButton {...props} />} />
        <TooltipContent>Diese Datenzeile wird nicht importiert.</TooltipContent>
      </Tooltip>
    );
  }
  return <ImportFehlerButton {...props} />;
}

function ImportFehlerButton(props: ImportFehlerButtonProps) {
  return (
    <Button
      variant="outline"
      {...props}
      className={cn(
        "text-center rounded-full bg-white hover:bg-gray-100 cursor-pointer shadow-xs",
        props.className,
      )}
    >
      <ImportStatusIcon toBeIgnored={props.toBeIgnored} /> DMS-Nullmessung fehlt
    </Button>
  );
}

function MyDropdownMenuContent(
  // todo: this function could use a better name
  {
    checked,
    onCheckedChange,
  }: {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
  },
) {
  return (
    <DropdownMenuContent className="w-84">
      <div className="px-2 py-1.5 text-sm text-muted-foreground">
        Diese Daten-Zeile enthält eine Messstelle, für die es keine
        DMS-Nullmessung gibt. Bitte entweder eine DMS-Nullmessung hierfür
        anlegen, oder die gesamte Zeile auslassen (=&nbsp;nicht importieren).
      </div>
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
