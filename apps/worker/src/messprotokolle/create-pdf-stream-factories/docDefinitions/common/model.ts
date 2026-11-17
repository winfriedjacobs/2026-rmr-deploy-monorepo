import { PdfMakeWrapper, type Stack, Txt } from "pdfmake-wrapper";
import type { IInfo } from "pdfmake-wrapper/lib/interfaces";
import { pageFooterWithPageNumbers } from "~/messprotokolle/dms/step5RenderDocDefinition/components/pageFooter.ts";
import {
  defaultStyle,
  PAGE_MARGIN_LEFT,
  PAGE_MARGIN_RIGHT,
  PAGE_MARGINS,
  PAGE_ORIENTATION,
  PAGE_SIZE,
  STYLE_PAGE_FOOTER,
  STYLE_PAGE_HEADER,
  STYLE_PROTOCOL_LABEL,
  STYLE_RMR_TABLE,
  STYLE_TABLE_HEADER,
} from "~/messprotokolle/dms/step5RenderDocDefinition/constants/styles.ts";
import type { TDocDefinition } from "~/messprotokolle/dms/step5RenderDocDefinition/interfaces/docDefinition.ts";
import type { TStyles } from "~/messprotokolle/sdm/step5RenderDocDefinition/interfaces/docDefinition.ts";
import { recursiveUnwrap } from "~/utils/pdfUnwrap.ts";

export const styles: TStyles = {
  [STYLE_PAGE_HEADER]: {
    alignment: "left",
    fontSize: 18,
    bold: false,
    margin: [PAGE_MARGIN_LEFT, 10, PAGE_MARGIN_RIGHT, 10],
    color: "#000000",
    font: "Roboto",
  },
  [STYLE_PAGE_FOOTER]: {
    bold: false,
    fontSize: 10,
    margin: [PAGE_MARGIN_LEFT, 10, PAGE_MARGIN_RIGHT, 0],
    color: "#666666",
    alignment: "center",
    font: "ArialNarrow",
  },
  subheader: {
    fontSize: 16,
    bold: true,
    margin: [0, 10, 0, 5],
    color: "#000000",
    alignment: "left",
    font: "Roboto",
  },
  [STYLE_RMR_TABLE]: {
    alignment: "center",
    margin: [0, 0, 0, 0],
    fontSize: 9,
    color: "#000000",
    font: "ArialNarrow",
    lineHeight: 1, // 1.2,
  },
  [STYLE_PROTOCOL_LABEL]: {
    fontSize: 9,
    color: "#000000",
    font: "ArialNarrow",
    alignment: "left",
  },
  [STYLE_TABLE_HEADER]: {
    alignment: "center",
    color: "#000000",
    bold: true,
    fontSize: 9,
    font: "ArialNarrow",
    background: "#f5f5f5",
    fillColor: "#f5f5f5",
  },
};

export function messprotokollHeader(text: string) {
  return new Txt(text)
    .style(STYLE_PAGE_HEADER)
    .alignment("left")
    .fontSize(18)
    .bold()
    .margin([PAGE_MARGIN_LEFT, 10, PAGE_MARGIN_RIGHT, 10]);
}

export function createDocDefinitions(
  reportContent: Stack,
  headerText: string,
  pdfInfo: {
    title: string;
    author: string;
    subject: string;
  },
): TDocDefinition {
  const pdf = new PdfMakeWrapper();
  const pdfInfoWithCreationDate: IInfo = {
    ...pdfInfo,
    creationDate: new Date() as unknown as string, // because the type definition expects a string, but the implementation expects a Date
  };

  pdf.header(messprotokollHeader(headerText));

  pdf.add(reportContent);

  pdf.footer((currentPage: number, pageCount: number) =>
    recursiveUnwrap(pageFooterWithPageNumbers(currentPage, pageCount)),
  );

  pdf.styles(styles);
  pdf.defaultStyle(defaultStyle);
  pdf.pageMargins(PAGE_MARGINS);
  pdf.pageSize(PAGE_SIZE);
  pdf.pageOrientation(PAGE_ORIENTATION);

  pdf.info(pdfInfoWithCreationDate);

  const docDefinition = recursiveUnwrap(pdf.getDefinition()) as TDocDefinition;

  docDefinition.compress = true;
  docDefinition.version = "1.4";

  return docDefinition;
}
