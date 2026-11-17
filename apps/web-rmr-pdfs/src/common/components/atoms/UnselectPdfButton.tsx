import { X } from "lucide-react";
import { Button } from "~/components/ui/button";

interface UnselectPdfButtonProps {
  onClick: () => void;
}

export function UnselectPdfButton({ onClick }: UnselectPdfButtonProps) {
  return (
    <Button
      variant="destructive"
      size="icon-sm"
      onClick={onClick}
      title="Abwählen"
      className="cursor-pointer"
    >
      <X />
    </Button>
  );
}
