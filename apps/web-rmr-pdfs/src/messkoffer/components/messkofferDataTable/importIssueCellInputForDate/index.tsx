import { Calendar } from "lucide-react";
import { type ComponentProps, useEffect, useState } from "react";
import { Button } from "~/components/ui/button";
import { Calendar as CalendarComponent } from "~/components/ui/calendar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Input } from "~/components/ui/input";
import { Separator } from "~/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "~/components/ui/table";
import { cn } from "~/lib/utils";
import { useImportErrorFromContext } from "~/messkoffer/components/messkofferDataTable/ImportErrorRow/importErrorContext";
import { useImportIssueCellDateStore } from "~/messkoffer/components/messkofferDataTable/importIssueCellInputForDate/store";
import { BASIC_DATEIMPORT_FIELDS_DESCRIPTIONS } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export function ImportIssueCellInputForDate({
  overrideValue,
  setOverrideValue,
}: {
  overrideValue?: string | Date;
  setOverrideValue: (val: Date) => void;
}) {
  const [open, setOpen] = useState(false);
  const {
    date,
    hours,
    minutes,
    seconds,
    setDate,
    setHours,
    setMinutes,
    setSeconds,
    resultingDate,
  } = useImportIssueCellDateStore();

  useEffect(() => {
    setDate(null);
    setHours(null);
    setMinutes(null);
    setSeconds(null);
  }, [setDate, setHours, setMinutes, setSeconds]);

  const updateDateTime = (
    newDate: Date | undefined,
    newHours: string,
    newMinutes: string,
    newSeconds: string,
  ) => {
    if (newDate) {
      const resultingValue = resultingDateTime(
        newDate,
        newHours,
        newMinutes,
        newSeconds,
      );
      // setOverrideValue(format(resultingValue, "dd.MM.yyyy HH:mm:ss"));
      setOverrideValue(resultingValue);
    }
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger>
        <ImportIssueCellButtonForDate
          overrideValue={
            resultingDate?.toLocaleString() ??
            (overrideValue ? String(overrideValue) : "")
          }
        />
      </DropdownMenuTrigger>
      <MyDropdownMenuContent
        date={date}
        setDate={(newDate) => {
          setDate(newDate);
          updateDateTime(newDate, hours, minutes, seconds);
        }}
        hours={hours}
        setHours={(newHours) => {
          setHours(newHours);
          updateDateTime(date, newHours, minutes, seconds);
        }}
        minutes={minutes}
        setMinutes={(newMinutes) => {
          setMinutes(newMinutes);
          updateDateTime(date, hours, newMinutes, seconds);
        }}
        seconds={seconds}
        setSeconds={(newSeconds) => {
          setSeconds(newSeconds);
          updateDateTime(date, hours, minutes, newSeconds);
        }}
        onClose={() => setOpen(false)}
      />
    </DropdownMenu>
  );
}

type ImportIssueCellButtonForDateProps = ComponentProps<typeof Button> & {
  overrideValue?: string | number;
};

function ImportIssueCellButtonForDate(
  props: ImportIssueCellButtonForDateProps,
) {
  return (
    <Button
      className={cn(
        "text-center rounded-full bg-white hover:bg-gray-100 text-black text-[12px] font-narrow w-50 cursor:pointer shadow-xs",
        props.className,
      )}
    >
      <Calendar data-icon="inline-start" />
      <span className="w-3/4 truncate">{props.overrideValue}</span>
    </Button>
  );
}

function MyDropdownMenuContent({
  date,
  setDate,
  hours,
  setHours,
  minutes,
  setMinutes,
  seconds,
  setSeconds,
  onClose,
}: {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  hours: string;
  setHours: (hours: string) => void;
  minutes: string;
  setMinutes: (minutes: string) => void;
  seconds: string;
  setSeconds: (seconds: string) => void;
  onClose?: () => void;
}) {
  return (
    <DropdownMenuContent className="flex flex-col gap-4 p-4 w-auto">
      <div className="flex gap-4">
        <div className="flex flex-col gap-4">
          <h1 className="font-semibold">Korrekturdaten:</h1>
          <Separator />
          <CalendarComponent
            mode="single"
            selected={date}
            onSelect={setDate}
            captionLayout="dropdown"
          />
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="no_reference">
              Zeit (HH:MM:SS)
            </label>
            <div className="flex gap-2 items-center">
              <TimeNumberInput
                value={hours}
                setValue={setHours}
                min={0}
                max={23}
                placeholder="HH"
              />
              <span>:</span>
              <TimeNumberInput
                value={minutes}
                setValue={setMinutes}
                min={0}
                max={59}
                placeholder="MM"
              />
              <span>:</span>
              <TimeNumberInput
                value={seconds}
                setValue={setSeconds}
                min={0}
                max={59}
                placeholder="SS"
              />
            </div>
          </div>
        </div>
        <Separator orientation="vertical" />
        <OriginalDefectiveData />
      </div>
      <Separator />
      <Button
        type="button"
        variant="outline"
        className="w-full cursor-pointer"
        onClick={onClose}
      >
        Schließen
      </Button>
    </DropdownMenuContent>
  );
}

function resultingDateTime(
  newDate: Date,
  newHours: string,
  newMinutes: string,
  newSeconds: string,
) {
  const dateTime = new Date(newDate);
  dateTime.setHours(Number.parseInt(newHours, 10) || 0);
  dateTime.setMinutes(Number.parseInt(newMinutes, 10) || 0);
  dateTime.setSeconds(Number.parseInt(newSeconds, 10) || 0);
  return dateTime;
}

function TimeNumberInput({
  value,
  setValue,
  min,
  max,
  placeholder,
}: {
  value: string;
  setValue: (val: string) => void;
  min: number;
  max: number;
  placeholder: string;
}) {
  return (
    <Input
      type="number"
      min={`${min}`}
      max={`${max}`}
      value={value}
      onChange={(e) => {
        const newValue = e.target.value;
        if (
          newValue === "" ||
          (Number(newValue) >= min && Number(newValue) <= max)
        ) {
          setValue(newValue.padStart(2, "0"));
        }
      }}
      className="w-16 text-center text-sm"
      placeholder={placeholder}
    />
  );
}

function OriginalDefectiveData() {
  // shows the original defective data related to import date and time, as they appear in the imported CSV file
  const { row: originalRow, error } = useImportErrorFromContext(); // from the Provider/Context
  return (
    <div className="flex flex-col gap-4 p-4 bg-red-50 rounded-md">
      <h1 className="font-semibold">Originale (fehlerhafte) Daten:</h1>
      <Separator />
      <Table>
        <TableBody>
          {Object.entries(BASIC_DATEIMPORT_FIELDS_DESCRIPTIONS).map(
            ([key, description]) => {
              const cellContent =
                (error as Record<string, { rawValue?: string }>)?.[key]
                  ?.rawValue ??
                (originalRow as Record<string, unknown>)?.[key] ??
                "";
              return (
                <TableRow key={key}>
                  <TableCell className="border border-border">
                    {description}:
                  </TableCell>
                  <TableCell className="border border-border">
                    {String(cellContent)}
                  </TableCell>
                </TableRow>
              );
            },
          )}
        </TableBody>
      </Table>
    </div>
  );
}
