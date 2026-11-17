import { Label } from "~/components/ui/label";
import { Switch } from "~/components/ui/switch";

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-center gap-2">
      <Label htmlFor="mit-weginformation">{label}</Label>
      <Switch
        id="mit-weginformation"
        checked={checked}
        onCheckedChange={(checked) => onChange(checked)}
      />
    </div>
  );
}
