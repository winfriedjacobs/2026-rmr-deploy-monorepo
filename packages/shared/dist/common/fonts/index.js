"use strict";
/**
 * Fonts configuration for PDF generation
 * Fonts directory for backend application (web apps do not have access to file system...)
 *
 * todo: this should be in dirEctory apps/worker
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fonts = void 0;
const node_path_1 = __importDefault(require("node:path"));
exports.fonts = {
    ArialNarrow: {
        normal: node_path_1.default.resolve(process.cwd(), "assets/fonts/arialn.ttf"),
        bold: node_path_1.default.resolve(process.cwd(), "assets/fonts/arialnb.ttf"),
        italics: node_path_1.default.resolve(process.cwd(), "assets/fonts/arialni.ttf"),
        bolditalics: node_path_1.default.resolve(process.cwd(), "assets/fonts/arialnbi.ttf"),
    },
    Roboto: {
        normal: node_path_1.default.resolve(process.cwd(), "assets/fonts/Roboto-Regular.ttf"),
        bold: node_path_1.default.resolve(process.cwd(), "assets/fonts/Roboto-Medium.ttf"),
        italics: node_path_1.default.resolve(process.cwd(), "assets/fonts/Roboto-Italic.ttf"),
        bolditalics: node_path_1.default.resolve(process.cwd(), "assets/fonts/Roboto-MediumItalic.ttf"),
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
