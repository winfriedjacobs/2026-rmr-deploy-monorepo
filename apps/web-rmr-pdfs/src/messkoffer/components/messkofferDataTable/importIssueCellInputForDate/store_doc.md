**TypeScript Function Overloading**

In TypeScript, having multiple function declarations with the same name like this is known as **Function Overloading**. It is a compile-time mechanism designed to maximize type safety and caller ergonomics without introducing runtime duplication or performance penalties.

There are not three separate runtime functions. Instead, there are **two overload signatures** followed by **one implementation signature**.

---

**Anatomy of the Declarations**

**1. Overload Signature 1 (No Arguments)**
```typescript
export function useImportIssueCellDateStore(): ImportIssueCellDateStore;
```
* **Purpose**: Defines the type contract when the hook is called without arguments (e.g., `const store = useImportIssueCellDateStore()`).
* **Return Type**: The entire store object (`ImportIssueCellDateStore`).

**2. Overload Signature 2 (With Selector)**
```typescript
export function useImportIssueCellDateStore<T>(
  selector: (state: ImportIssueCellDateStore) => T,
): T;
```
* **Purpose**: Defines the type contract when a selector function is passed (e.g., `const date = useImportIssueCellDateStore(s => s.date)`).
* **Return Type**: The specific selected slice of state `T`.

**3. Implementation Signature & Body**
```typescript
export function useImportIssueCellDateStore<T>(
  selector?: (state: ImportIssueCellDateStore) => T,
) {
  const [useStore] = useState(() => createImportIssueCellDateStore());
  return useStore(
    selector ?? (defaultSelector as (state: ImportIssueCellDateStore) => T),
  );
}
```
* **Purpose**: Contains the actual runtime code that executes when the function is called.
* **Compatibility Requirement**: The implementation signature must be broad enough to accept all parameter combinations and return types defined by the preceding overload signatures (hence `selector?` is optional).

---

**Practical Benefits and Utility**

1. **Zero Runtime Overhead & Maximum Efficiency**:
   * TypeScript type annotations and overload signatures are completely erased during compilation.
   * The emitted JavaScript contains only a single function definition, ensuring minimal bundle size and avoiding redundant execution logic.

2. **Error Prevention & Developer Productivity**:
   * Callers receive precise return types and accurate autocompletion directly from the IDE.
   * Eliminates the need for manual type assertions (`as ...`) at the call site, which minimizes human error and reduces debugging overhead.

3. **Flexibility Without Sacrificing Safety**:
   * It provides a clean, unified API surface that accommodates two distinct usage patterns (extracting a specific slice vs. accessing the entire store) while preserving strict compile-time verification.

