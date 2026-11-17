/**
 * The `recursiveUnwrap` function serves as a utility to convert `pdfmake-wrapper` (v2) objects
 * into plain JavaScript objects that are compatible with the core `pdfmake` library.
 *
 * ### Purpose
 * In the project, you are using `pdfmake-wrapper` to build PDF documents. This library provides
 * a fluent, class-based API (e.g., `new Txt('...').bold()`, `new Table(...)`). While these classes
 * make building PDFs easier, the actual `pdfmake` engine expects a simple, nested object structure
 * (the "document definition").
 *
 * The `recursiveUnwrap` function performs the following tasks:
 * 1. **Traverses the Object Tree**: It recursively visits every property of an object or element in an array.
 * 2. **Identifies Wrapper Objects**: It looks for objects that have a `content` property and internal
 *    metadata (properties starting with `_` like `_text`, `_stack`, etc., or a `data` property).
 *    These are characteristic of `pdfmake-wrapper` v2 components.
 * 3. **Extracts Raw Content and Preserves Properties**: When it finds such a wrapper, it "unwraps" it
 *    by extracting its `content` and merging it with any other public properties (like `colSpan`,
 *    `rowSpan`, `border`, `margin`, etc.) that are intended for the final `pdfmake` definition.
 * 4. **Preserves Dates**: It specifically checks for and preserves `Date` objects to ensure they
 *    aren't mangled during the object traversal.
 *
 * ### Why it is used
 * In your codebase (specifically in `docDefinitions.ts` for DMS and SDM), it is used in two key places:
 * - **Footers**:
 *   ```typescript
 *   pdf.footer((currentPage: number, pageCount: number) =>
 *     recursiveUnwrap(pageFooterWithPageNumbers(currentPage, pageCount)),
 *   );
 *   ```
 *   The `pageFooterWithPageNumbers` function returns a `Table` wrapper object. `pdfmake`'s footer
 *   callback needs a plain object, so `recursiveUnwrap` is used to convert that `Table` instance
 *   into its raw `pdfmake` representation.
 * - **Final Document Definition**:
 *   ```typescript
 *   const docDefinition = recursiveUnwrap(
 *     pdf.getDefinition(),
 *   ) as TDocDefinition;
 *   ```
 *   After building the PDF with `PdfMakeWrapper`, `getDefinition()` is called. `recursiveUnwrap`
 *   ensures that any remaining wrapper objects within that definition are fully flattened into
 *   plain objects before the document is rendered or further modified (like setting `compress` or `version`).
 *
 * ### Summary of logic
 * The core logic identifying a wrapper and merging its properties is:
 * ```typescript
 * if (obj.content && (keys.some((key) => key.startsWith("_")) || keys.includes("data"))) {
 *   const unwrappedContent = recursiveUnwrap(obj.content);
 *   // ... logic to merge non-internal properties from obj into unwrappedContent
 * }
 * ```
 * If the object looks like a `pdfmake-wrapper` component, it discards the wrapper and continues
 * recursion on the content inside it. This guarantees the final output is a clean, "unwrapped"
 * document definition.
 */

export function recursiveUnwrap(obj: unknown): unknown {
  if (Array.isArray(obj)) {
    return obj.map(recursiveUnwrap);
  }
  if (obj && typeof obj === "object") {
    // Preserve Date objects
    if (obj instanceof Date) {
      return obj;
    }

    // Check if it's a pdfmake-wrapper object (v2)
    // These objects have a 'content' property and internal properties like '_text', '_stack', etc.
    // Some objects like Cell have 'data' instead of an underscore-prefixed property.
    const keys = Object.keys(obj);
    const objAsRecord = obj as Record<string, unknown>;
    if (
      objAsRecord.content &&
      (keys.some((key) => key.startsWith("_")) || keys.includes("data"))
    ) {
      const unwrappedContent = recursiveUnwrap(objAsRecord.content);
      if (
        typeof unwrappedContent === "object" &&
        unwrappedContent !== null &&
        !Array.isArray(unwrappedContent)
      ) {
        const result = { ...unwrappedContent } as Record<string, unknown>;
        for (const key of keys) {
          if (
            !key.startsWith("_") &&
            key !== "content" &&
            key !== "data" &&
            typeof objAsRecord[key] !== "function"
          ) {
            result[key] = recursiveUnwrap(objAsRecord[key]);
          }
        }
        return result;
      }
      return unwrappedContent;
    }

    const newObj: Record<string, unknown> = {};
    for (const key of keys) {
      newObj[key] = recursiveUnwrap(objAsRecord[key]);
    }
    return newObj;
  }
  return obj;
}
