import type { Content } from "pdfmake/interfaces";
import type { ITable } from "pdfmake-wrapper";
import type { TStyles } from "~/messprotokolle/create-pdf-stream-factories/docDefinitions/common/model.ts";

export interface TDocHeader {
  style?: string;
  text: string;
  margin?: [number, number, number, number];
  alignment?: "left" | "center" | "right" | "justify";
  fontSize?: number;
  bold?: boolean;
}

export type TDocFooterFunction = (
  currentPage: number,
  pageCount: number,
  pageSize?: {
    width: number;
    height: number;
    orientation: "portrait" | "landscape";
  },
) => ITable;

export interface TDocDefinition {
  header?: TDocHeader | TDocFooterFunction;
  content: Content; // IStack;
  footer?: TDocFooterFunction;
  styles?: TStyles;
  defaultStyle?: TStyleDefinition;
  pageMargins?: [number, number, number, number] | number;
  pageSize?:
    | "4A0"
    | "2A0"
    | "A0"
    | "A1"
    | "A2"
    | "A3"
    | "A4"
    | "A5"
    | "A6"
    | "A7"
    | "A8"
    | "A9"
    | "A10"
    | "B0"
    | "B1"
    | "B2"
    | "B3"
    | "B4"
    | "B5"
    | "B6"
    | "B7"
    | "B8"
    | "B9"
    | "B10"
    | "C0"
    | "C1"
    | "C2"
    | "C3"
    | "C4"
    | "C5"
    | "C6"
    | "C7"
    | "C8"
    | "C9"
    | "C10"
    | "RA1"
    | "RA2"
    | "RA3"
    | "RA4"
    | "SRA1"
    | "SRA2"
    | "SRA3"
    | "SRA4"
    | "EXECUTIVE"
    | "FOLIO"
    | "LEGAL"
    | "LETTER"
    | "TABLOID"
    | { width: number; height: number | "auto" };
  pageOrientation?: "portrait" | "landscape";
  background?: string;
  watermark?:
    | string
    | {
        text: string;
        color?: string;
        opacity?: number;
        font?: string;
        fontSize?: number;
        bold?: boolean;
        italics?: boolean;
        angle?: number;
      };
  info?: {
    title?: string;
    author?: string;
    subject?: string;
    keywords?: string;
    creator?: string;
    producer?: string;
    creationDate?: Date;
    modificationDate?: Date;
  };
  compress?: boolean;
  version?: "1.3" | "1.4" | "1.5" | "1.6" | "1.7" | "1.7ext3";
}

export type TMargin =
  | [number, number, number, number]
  | [number, number]
  | number;

export interface TStyleDefinition {
  fontSize?: number;
  bold?: boolean;
  italics?: boolean;
  alignment?: "left" | "center" | "right" | "justify";
  margin?: TMargin;
  color?: string;
  background?: string;
  decoration?: "underline" | "lineThrough" | "overline";
  decorationStyle?: "dashed" | "dotted" | "double" | "wavy";
  decorationColor?: string;
  font?: string;
  lineHeight?: number;
  noWrap?: boolean;
  preserveLeadingSpaces?: boolean;
  markerColor?: string;
  fillColor?: string;
  fillOpacity?: number;
  characterSpacing?: number;
  leadingIndent?: number;
  opacity?: number;
  columnGap?: number | string;
}
