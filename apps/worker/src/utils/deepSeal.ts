// todo: use "as const" in Typescript!  (compilation time safety)
// todo: use deepFreeze (--> runtime safety)

/**
 * Recursively seals an object: no new properties, no deletions,
 * but existing values can still be changed.
 */
export function deepSeal<T extends object>(
  obj: T,
  seen = new WeakSet<object>(),
): T {
  if (seen.has(obj)) {
    return obj;
  }
  seen.add(obj);

  // Retrieve all property names (including symbols) defined on obj
  const propNames = Reflect.ownKeys(obj);

  for (const name of propNames) {
    const descriptor = Object.getOwnPropertyDescriptor(obj, name);

    // Only process data properties with values (avoid triggering getters)
    if (descriptor && "value" in descriptor) {
      const value = descriptor.value;

      // If the property is an object or function, seal it recursively
      if (value && (typeof value === "object" || typeof value === "function")) {
        deepSeal(value, seen);
      }
    }
  }

  return Object.seal(obj);
}

/**
 * Recursively freezes an object: no new properties, no deletions,
 * and no value changes.
 */
export function deepFreeze<T extends object>(
  obj: T,
  seen = new WeakSet<object>(),
): Readonly<T> {
  if (seen.has(obj)) {
    return obj as Readonly<T>;
  }
  seen.add(obj);

  const propNames = Reflect.ownKeys(obj);

  for (const name of propNames) {
    const descriptor = Object.getOwnPropertyDescriptor(obj, name);

    if (descriptor && "value" in descriptor) {
      const value = descriptor.value;

      // Recursive call if the value is an object or function and not frozen
      if (
        value &&
        (typeof value === "object" || typeof value === "function") &&
        !Object.isFrozen(value)
      ) {
        deepFreeze(value, seen);
      }
    }
  }

  return Object.freeze(obj);
}
