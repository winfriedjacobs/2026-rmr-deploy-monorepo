import { Upload } from "lucide-react";
import { type ChangeEvent, useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { useMesskofferDataTableStore } from "~/messkoffer/components/messkofferDataTable/store/store";
import { checkForMessstelleUndDatumVorhanden } from "~/messkoffer/importAndStore/checkForMessstelleUndDatumVorhanden";
import { checkForOhneNullmessung } from "~/messkoffer/importAndStore/checkForOhneNullmessung";
import { parseFileContent } from "~/messkoffer/importAndStore/parseMesskofferDateiContent";

export function MesskofferDateiUpload() {
  const { setRows, setErrors } = useMesskofferDataTableStore();
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.name.toLowerCase().endsWith(".dat")) {
        setFile(selectedFile);
        setRows([]);
        setErrors([]);
      } else {
        alert("Bitte wählen Sie eine .dat Datei aus.");
        event.target.value = "";
        setFile(null);
        setRows([]);
        setErrors([]);
      }
    }
  };

  const handleUpload = () => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target?.result as string;
      let [parsedRows, errors] = parseFileContent(text);

      [parsedRows, errors] = await checkForOhneNullmessung(parsedRows, errors);

      [parsedRows, errors] = await checkForMessstelleUndDatumVorhanden(
        parsedRows,
        errors,
      );

      setRows(parsedRows);
      setErrors(errors);
      // alert(`Datei "${file.name}" wurde erfolgreich geladen.`); // TODO: show this in a Toast message
    };

    reader.readAsText(file);
  };

  return (
    <div className="flex flex-col gap-3 w-full max-w-md">
      <div className="flex flex-col gap-2">
        <label htmlFor="messkoffer-upload" className="text-[17px] font-medium">
          Messkoffer-Datei auswählen (.dat)
        </label>
        <Input
          id="messkoffer-upload"
          type="file"
          accept=".dat"
          onChange={handleFileChange}
          className="cursor-pointer"
        />
      </div>
      {file && (
        <div className="flex flex-col gap-3">
          <div className="text-[17px] text-muted-foreground">
            Ausgewählt:{" "}
            <span className="font-semibold text-foreground">{file.name}</span>
          </div>
          <Button
            onClick={handleUpload}
            className="cursor-pointer text-[17px] w-full"
          >
            <Upload className="mr-2 h-4 w-4" />
            Laden & Anzeigen
          </Button>
        </div>
      )}
    </div>
  );
}
