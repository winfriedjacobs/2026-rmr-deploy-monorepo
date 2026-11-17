import { Input } from "~/components/ui/input";

export function ImportIssueCellInput({
  overrideValue,
  setOverrideValue,
  onBlur,
}: {
  overrideValue?: string | number;
  setOverrideValue: (val: string) => void;
  onBlur: () => void;
}) {
  return (
    <Input
      className="text-center rounded-md bg-white text-[12px] font-narrow w-20"
      value={overrideValue}
      onChange={(e) => {
        const newValue = e.target.value;
        setOverrideValue(newValue);
      }}
      onBlur={onBlur}
    />
  );
}
