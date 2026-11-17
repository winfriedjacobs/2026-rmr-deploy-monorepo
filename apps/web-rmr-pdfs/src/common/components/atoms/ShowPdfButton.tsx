import { FileText, TriangleAlert } from "lucide-react";
import { Loading } from "~/common/components/atoms/Loading";
import { Button } from "~/components/ui/button";

interface ShowPdfButtonProps {
  url: string;
  pdfIsCreated: boolean;
  pdfCreationFailed: boolean;
}

export const ShowPdfButton = ({
  url,
  pdfIsCreated,
  pdfCreationFailed,
}: ShowPdfButtonProps) => {
  const disabled = !pdfIsCreated;
  const title = pdfCreationFailed
    ? "Pdf-Dokument wurde nicht erstellt"
    : pdfIsCreated
      ? "Pdf-Dokument öffnen"
      : "Pdf-Dokument wird erstellt";
  return (
    <Button
      title={title}
      disabled={disabled}
      variant="outline"
      size="icon-sm"
      nativeButton={false}
      className={disabled ? "cursor-default pointer-events-auto" : ""}
      render={
        // biome-ignore lint/a11y/useAnchorContent: lint/a11y/useAnchorContent
        <a href={url} target="_blank" rel="noreferrer" />
      }
    >
      {pdfCreationFailed ? (
        <TriangleAlert />
      ) : pdfIsCreated ? (
        <FileText />
      ) : (
        <Loading />
      )}
    </Button>
  );
};
