/**
 * Hashes a password using SHA-256.
 * This implementation uses the Web Crypto API, which is available in modern browsers, Node.js, and Bun.
 *
 * @param password The plain text password to hash.
 * @returns A promise that resolves to the hex-encoded SHA-256 hash.
 */
export async function hashPassword(password: string): Promise<string> {
  const msgUint8 = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return hashHex;
}
