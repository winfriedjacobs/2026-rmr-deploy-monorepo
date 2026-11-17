import { Txt } from "pdfmake-wrapper";

export const formatVal = (v: string | number | null | undefined) =>
  v === null || v === undefined ? "-" : String(v);

export const centered = (
  t: string,
  margin: number | [number, number, number, number] = 0,
) => new Txt(t).alignment("center").margin(margin);

export const horizontalLeft = (
  t: string,
  margin: number | [number, number, number, number] = 0,
) => new Txt(t).alignment("left").margin(margin);

export const pageFooterWithPageNumbers = (
  currentPage: number,
  pageCount: number,
) => {
  return {
    columns: [
      {
        text: `Seite ${currentPage} von ${pageCount}`,
        alignment: "center",
      },
    ],
  };
};
