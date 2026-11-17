import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import { convertTimestampToLocalForUI } from "@packages/shared/common/convert";
import { makeDownloadUrlForMessprotokoll } from "@packages/shared/common/paths/download";
import type { MessungPair } from "@packages/shared/common/schemas/dmsSdm";
import type React from "react";
import { DownloadPdfButton } from "~/common/components/atoms/DownloadPdfButton";
import { ShowPdfButton } from "~/common/components/atoms/ShowPdfButton";
import { UnselectPdfButton } from "~/common/components/atoms/UnselectPdfButton";
import { MessstellenBadge } from "~/messprotokolle/components/atoms/MessstellenBadge";
import type { StateOfPdfCreation } from "~/messprotokolle/store/handleMessungProps";
import type { SelectionState } from "../store";

export type MessungenProps = Pick<
  SelectionState,
  "messtyp" | "groupedMessungen" | "dictPdfOrders" | "unselectMessung"
>;

export const MessungenUrlsTreeView: React.FC<MessungenProps> = ({
  messtyp,
  groupedMessungen,
  dictPdfOrders,
  unselectMessung,
}) => {
  if (groupedMessungen.length === 0) {
    return (
      <div className="text-muted-foreground text-[17px] italic">
        Keine Messungen ausgewählt.
      </div>
    );
  }

  return (
    <div
      style={{ fontFamily: "sans-serif", lineHeight: "1.6", fontSize: "17px" }}
    >
      {groupedMessungen.map(([messstelle, dictMessungen]) => {
        // We sort by the key, which sorts the data by date
        const orderedEntries = Object.entries(dictMessungen).sort((a, b) =>
          a[0] > b[0] ? 1 : -1,
        );
        return (
          <div key={`${messstelle}`} style={{ marginBottom: "1rem" }}>
            <MessstellenBadge number={messstelle} />
            <ul
              style={{
                listStyleType: "none",
                margin: "0.2rem 0 0 1.2rem",
                padding: 0,
              }}
            >
              {orderedEntries.map(([key, messung]) => {
                const pdfCreationResult = dictPdfOrders[key];
                return (
                  <MessungListItem
                    key={key}
                    messung={messung}
                    pdfCreationResult={pdfCreationResult}
                    typ={messtyp || "DMS"}
                    onUnSelect={() => unselectMessung(messung)}
                  />
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

interface MessungListItemProps {
  messung: MessungPair;
  onUnSelect: () => void;
  pdfCreationResult?: StateOfPdfCreation;
  typ: DmsOrSdm;
}

const MessungListItem = ({
  messung,
  typ,
  pdfCreationResult,
  onUnSelect,
}: MessungListItemProps) => {
  const contentString = convertTimestampToLocalForUI(messung[1]);
  const [url, downloadFilename] = makeDownloadUrlForMessprotokoll(typ, messung);

  const contentStringWithoutComma = contentString.replace(",", "");

  const pdfIsCreated = !pdfCreationResult;
  const pdfCreationFailed = pdfCreationResult === "PROCESSING_FAILED";

  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginBottom: "4px",
      }}
    >
      <span style={{ minWidth: "150px" }}>{contentStringWithoutComma}</span>

      <ShowPdfButton
        url={url}
        pdfIsCreated={pdfIsCreated}
        pdfCreationFailed={pdfCreationFailed}
      />
      <DownloadPdfButton
        url={url}
        pdfIsCreated={pdfIsCreated}
        downloadFilename={downloadFilename}
      />

      <UnselectPdfButton onClick={onUnSelect} />
    </li>
  );
};
