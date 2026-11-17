import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import { PATH_PREFIX_MESSPROTOKOLLE_BLANKO } from "@packages/shared/common/constants/paths";
import _ from "lodash";
import { DownloadIcon, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { classesForMessstellenBadge } from "~/messprotokolle/components/atoms/MessstellenBadge";
import { createFileName } from "~/messprotokolle/downloadFilename";
import { downloadFile, showFile } from "~/utils/download";

export function BlankoProtokoll({
  messtyp,
  numbers,
}: {
  messtyp: DmsOrSdm | null;
  numbers: number[];
}) {
  const [number, setNumber] = useState<number | null>(numbers[0] ?? null);

  useEffect(() => {
    setNumber(numbers[0] ?? null);
  }, [numbers[0]]);

  const parseAndSetNumber = (aValue: string) => {
    const parsedNumber = parseInt(aValue, 10);
    if (Number.isNaN(parsedNumber)) {
      // Does not occur very often, because in most of the cases it corrects itself with parseInt(),
      // --> e.g., parseInt() strips all characters after the first non-digit character.
      // So we mostly get here when the aValue is an empty string or when it when the first character is not a digit.
      setNumber(null);
    } else {
      setNumber(parsedNumber);
    }
  };

  const url = `${PATH_PREFIX_MESSPROTOKOLLE_BLANKO}/${messtyp}/${number}`;
  const classesForInput = `inline-flex w-20 ${classesForMessstellenBadge} font-medium rounded-4xl text-center border-transparent`;

  // ann.: we could define input type="number", but:
  // - a non-number input corrects itself with parseInt() (in parseAndSetNumber())
  // - the type "number" shows an ugly spinner
  return (
    <>
      <h4 className="text-lg font-semibold">Blanko-Protokoll {messtyp}</h4>
      <div className="text-md flex items-center gap-2">
        für Messstelle *
        <Input
          type="text"
          value={`${number ?? ""}`}
          onChange={(e) => parseAndSetNumber(e.target.value)}
          className={classesForInput}
        />
      </div>

      <Button
        disabled={_.isNil(messtyp) || _.isNil(number)}
        variant="outline"
        className={`justify-start w-full text-[17px]`}
        onClick={async () => {
          showFile(url);
        }}
      >
        <FileText className="mr-2 h-4 w-4" />
        Anzeigen
      </Button>

      <Button
        disabled={_.isNil(messtyp) || _.isNil(number)}
        variant="outline"
        className={`justify-start w-full text-[17px]`}
        onClick={async () => {
          const downloadFilename = createFileName(messtyp, number);
          downloadFile(url, downloadFilename);
        }}
      >
        <DownloadIcon className="mr-2 h-4 w-4" />
        Herunterladen
      </Button>

      <p className="text-xs text-muted-foreground">
        * Hier kann eine beliebige Messstelle eingegeben werden, oder eine neue,
        bislang nicht existierende Messstelle.
      </p>
    </>
  );
}
