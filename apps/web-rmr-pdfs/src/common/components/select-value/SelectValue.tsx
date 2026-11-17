import { Check } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "~/components/ui/command";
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

export function SelectValue<T>({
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
  return (
    <div
      className={`space-y-2 ${width} flex flex-col items-center text-[17px]`}
    >
      <span className="text-[17px] font-medium">{label}</span>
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
                  onSelect={() => onSelect(val)}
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
    </div>
  );
}

export function stringFilter(value: string, search: string) {
  return value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0;
}

export function stringFilterForNumbers(value: number, search: string) {
  return `${value}`.includes(search) ? 1 : 0;
}
