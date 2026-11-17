import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import "dayjs/locale/de";
import { de } from "date-fns/locale";
import { CalendarIcon, X } from "lucide-react";
import * as React from "react";

dayjs.extend(customParseFormat);

import { useId } from "react";
import { Calendar } from "~/components/ui/calendar";
import { Field, FieldLabel } from "~/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "~/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { cn } from "~/lib/utils";
import { dayDateFormatForUI } from "~/utils/date";

const DATE_FORMAT = "DD.MM.YYYY";

export function DatePickerInput({
  label,
  value: valueProp,
  onChange,
  className,
}: {
  label: string;
  value?: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(
    valueProp || undefined,
  );
  const [month, setMonth] = React.useState<Date | undefined>(
    valueProp || undefined,
  );
  const [value, setValue] = React.useState(dayDateFormatForUI(valueProp));

  React.useEffect(() => {
    const d = valueProp || undefined;
    setDate(d);
    setValue(dayDateFormatForUI(valueProp));
    if (d) {
      setMonth(d);
    }
  }, [valueProp]);

  const id = useId();
  return (
    <Field className={cn("mx-auto w-48", className)}>
      <FieldLabel htmlFor={id} className="text-[14px] pl-1">
        {label}
      </FieldLabel>
      <InputGroup>
        <InputGroupInput
          id={id}
          value={value}
          placeholder="DD.MM.YYYY"
          onChange={(e) => {
            const inputValue = e.target.value;
            setValue(inputValue);

            if (!inputValue) {
              setDate(undefined);
              onChange(null);
              return;
            }

            const parsedDate = dayjs(inputValue, DATE_FORMAT, "de");
            if (parsedDate.isValid()) {
              const d = parsedDate.toDate();
              setDate(d);
              setMonth(d);
              onChange(d);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            }
          }}
        />
        <InputGroupAddon align="inline-end">
          {value && (
            <InputGroupButton
              variant="ghost"
              size="icon-xs"
              aria-label="Clear date"
              onClick={() => {
                setDate(undefined);
                setValue("");
                onChange(null);
              }}
            >
              <X />
              <span className="sr-only">Clear date</span>
            </InputGroupButton>
          )}
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger>
              <InputGroupButton
                variant="ghost"
                size="icon-xs"
                aria-label="Select date"
              >
                <CalendarIcon />
                <span className="sr-only">Select date</span>
              </InputGroupButton>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="end"
              alignOffset={-8}
              sideOffset={10}
            >
              <Calendar
                mode="single"
                selected={date}
                month={month}
                onMonthChange={setMonth}
                locale={de}
                onSelect={(selectedDate: Date | undefined) => {
                  const d = selectedDate || undefined;
                  setDate(d);
                  setValue(dayDateFormatForUI(d));
                  if (d) {
                    setMonth(d);
                  }
                  onChange(selectedDate || null);
                  setOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
