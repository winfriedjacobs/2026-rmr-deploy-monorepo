export const STYLE_PAGE_HEADER = "header";
export const STYLE_PAGE_FOOTER = "pageFooter";

export const STYLE_RMR_TABLE = "rmrTable";
export const STYLE_PROTOCOL_LABEL = "protocol_label";
export const STYLE_TABLE_HEADER = "tableHeader";

export const PAGE_MARGIN_LEFT = 40;
export const PAGE_MARGIN_RIGHT = 40;
export const PAGE_MARGIN_TOP = 60;
export const PAGE_MARGIN_BOTTOM = 60;

export const PAGE_MARGINS: [number, number, number, number] = [
  PAGE_MARGIN_LEFT,
  PAGE_MARGIN_TOP,
  PAGE_MARGIN_RIGHT,
  PAGE_MARGIN_BOTTOM,
];

export const PAGE_SIZE = "A4" as const;
export const PAGE_ORIENTATION = "portrait" as const;

export const defaultStyle = {
  font: "ArialNarrow",
  fontSize: 10,
  color: "#000000",
  lineHeight: 1, // 1.2,
  alignment: "left" as const,
  preserveLeadingSpaces: false,
  preserveTrailingSpaces: false,
};
