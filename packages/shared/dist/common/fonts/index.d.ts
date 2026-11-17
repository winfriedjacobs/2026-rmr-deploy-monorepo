/**
 * Fonts configuration for PDF generation
 * Fonts directory for backend application (web apps do not have access to file system...)
 *
 * todo: this should be in dirEctory apps/worker
 */
import type { TFontDictionary } from "pdfmake/interfaces";
export declare const fonts: TFontDictionary;
