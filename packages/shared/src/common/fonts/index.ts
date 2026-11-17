/**
 * Fonts configuration for PDF generation
 * Fonts directory for backend application (web apps do not have access to file system...)
 *
 * todo: this should be in dirEctory apps/worker
 */

import path from "node:path";
import type { TFontDictionary } from "pdfmake/interfaces";

export const fonts: TFontDictionary = {
  ArialNarrow: {
    normal: path.resolve(process.cwd(), "assets/fonts/arialn.ttf"),
    bold: path.resolve(process.cwd(), "assets/fonts/arialnb.ttf"),
    italics: path.resolve(process.cwd(), "assets/fonts/arialni.ttf"),
    bolditalics: path.resolve(process.cwd(), "assets/fonts/arialnbi.ttf"),
  },
  Roboto: {
    normal: path.resolve(process.cwd(), "assets/fonts/Roboto-Regular.ttf"),
    bold: path.resolve(process.cwd(), "assets/fonts/Roboto-Medium.ttf"),
    italics: path.resolve(process.cwd(), "assets/fonts/Roboto-Italic.ttf"),
    bolditalics: path.resolve(
      process.cwd(),
      "assets/fonts/Roboto-MediumItalic.ttf",
    ),
  },
};

// export const fontsIntermediate = {
//   // Roboto: {
//   //    normal: 'fonts/Roboto-Regular.ttf',
//   //    bold: 'fonts/Roboto-Medium.ttf',
//   //    italics: 'fonts/Roboto-Italic.ttf',
//   //    bolditalics: 'fonts/Roboto-MediumItalic.ttf'
//   // },
//   // ArialNarrow: {
//   Roboto: {
//     normal: path.resolve(process.cwd(), "assets/fonts/arialn.ttf"),
//     bold: path.resolve(process.cwd(), "assets/fonts/arialnb.ttf"),
//     italics: path.resolve(process.cwd(), "assets/fonts/arialni.ttf"),
//     bolditalics: path.resolve(process.cwd(), "assets/fonts/arialnbi.ttf"),
//   },
// };
