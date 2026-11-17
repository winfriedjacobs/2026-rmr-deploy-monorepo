import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "~/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "~/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { cn } from "~/lib/utils";

type SelectValueProps<T> = {
  label: string;
  selected: T[];
  // biome-ignore lint/suspicious/noExplicitAny: onSelect returns any
  onSelect: (value: T) => any;
  availableValues: T[];
  width: string;
  emptyText: string;
  filter?: (value: T, search: string) => number;
  extractValue?: (value: T) => string;
  listContains?: (list: T[], compareValue: T) => boolean;
};

export function SelectValueDropdown<T>({
  label,
  selected,
  onSelect,
  availableValues,
  width,
  emptyText,
  filter,
  extractValue = (value: T) => `${value}`,
  listContains = (list: T[], compareValue: T) => list.includes(compareValue),
}: SelectValueProps<T>) {
  const [open, setOpen] = useState(false);

  const selectedValue = selected.length > 0 ? extractValue(selected[0]) : "";

  return (
    <div className={`space-y-2 ${width} flex flex-col items-left text-[17px]`}>
      <span className="text-[14px] font-medium pl-1">{label}</span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className={cn(
                "justify-between font-normal text-[17px] h-10 px-3",
                width,
              )}
            />
          }
        >
          <span className="truncate">{selectedValue || "---"}</span>
          <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </PopoverTrigger>
        <PopoverContent className={cn("p-0", width)}>
          <Command filter={filter} className="text-[17px]">
            <CommandInput placeholder="Filtern..." className="text-[17px]" />
            <CommandList className="max-h-120">
              <CommandEmpty className="text-[17px]">{emptyText}</CommandEmpty>
              <CommandGroup>
                {availableValues.map((val) => {
                  const extractedValue = extractValue(val);
                  return (
                    <CommandItem
                      key={extractedValue}
                      onSelect={() => {
                        onSelect(val);
                        setOpen(false);
                      }}
                      className="text-[17px]"
                    >
                      <div className="flex">
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            listContains(selected, val)
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {`${extractedValue}`.split(",").map((word, index) => (
                          <span key={index} className="inline-block w-23">
                            {word}
                          </span>
                        ))}
                      </div>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
