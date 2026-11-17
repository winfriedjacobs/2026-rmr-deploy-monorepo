import { useState } from "react";
import { TableCell } from "~/components/ui/table";
import { ImportIssueCellInput } from "~/messkoffer/components/messkofferDataTable/ImportErrorRow/importIssueCellInput";
import { ImportIssueCellInputForDate } from "~/messkoffer/components/messkofferDataTable/importIssueCellInputForDate";
import type { MesskofferImportIssue } from "~/messkoffer/typesAndSchemas/messkofferErrors";
import { convertStringOrNumberOrDateToString } from "../convertMessdatumUhrzeit";

export function ImportIssueCell({
  cellContent,
  issue,
  toBeIgnored,
  onOverrideValueChanged,
}: {
  cellContent?: string | number | Date | null;
  issue?: MesskofferImportIssue;
  toBeIgnored: boolean;
  onOverrideValueChanged: (newValue: string | number | Date | null) => void;
}) {
  const [overrideValue, setOverrideValue] = useState<string | Date>(
    issue?.rawValue ?? "",
  );
  const active = !toBeIgnored && issue !== undefined;
  let color: string;
  if (toBeIgnored) {
    color = issue === undefined ? "bg-gray-100" : "bg-gray-300";
  } else {
    color = issue === undefined ? "bg-red-100" : "bg-red-500";
  }
  if (issue?.key === "MessdatumUhrzeit") {
    return (
      <TableCell className={`text-center ${color}`}>
        {!active ? (
          issue === undefined ? (
            convertStringOrNumberOrDateToString(
              convertStringOrNumberOrDateToString(cellContent),
            )
          ) : (
            convertStringOrNumberOrDateToString(
              convertStringOrNumberOrDateToString(overrideValue),
            )
          )
        ) : (
          <ImportIssueCellInputForDate
            overrideValue={overrideValue}
            setOverrideValue={(val) => {
              setOverrideValue(val);
              onOverrideValueChanged(val);
            }}
          />
        )}
      </TableCell>
    );
  } else {
    return (
      <TableCell className={`text-center ${color}`}>
        {!active ? (
          issue === undefined ? (
            convertStringOrNumberOrDateToString(cellContent)
          ) : (
            convertStringOrNumberOrDateToString(overrideValue)
          )
        ) : (
          <ImportIssueCellInput
            overrideValue={convertStringOrNumberOrDateToString(overrideValue)}
            setOverrideValue={setOverrideValue}
            onBlur={() => onOverrideValueChanged(overrideValue)}
          />
        )}
      </TableCell>
    );
  }
}
