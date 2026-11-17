import { Download } from "lucide-react";
import { Button } from "~/components/ui/button";

interface DownloadPdfButtonProps {
  url: string;
  pdfIsCreated: boolean;
  downloadFilename: string;
}

export const DownloadPdfButton = ({
  url,
  pdfIsCreated,
  downloadFilename,
}: DownloadPdfButtonProps) => {
  const disabled = !pdfIsCreated;
  const title = disabled ? "" : "Pdf-Dokument herunterladen";
  return (
    <Button
      title={title}
      disabled={disabled}
      variant="outline"
      size="icon-sm"
      className={disabled ? "cursor-default pointer-events-auto" : ""}
      nativeButton={false}
      render={
        // biome-ignore lint/a11y/useAnchorContent: lint/a11y/useAnchorContent
        <a href={url} download={downloadFilename} rel="noreferrer" />
      }
    >
      <Download color={pdfIsCreated ? undefined : "lightgray"} />
    </Button>
  );
};
