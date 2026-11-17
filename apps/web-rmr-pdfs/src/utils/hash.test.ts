import { describe, expect, test } from "vitest";
import { hashPassword } from "./hash";

describe("hashPassword", () => {
  test("should correctly hash 'password' to SHA-256 hex", async () => {
    const password = "password";
    const expectedHash =
      "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8";
    const result = await hashPassword(password);
    expect(result).toBe(expectedHash);
  });

  test("should correctly hash an empty string", async () => {
    const password = "";
    const expectedHash =
      "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    const result = await hashPassword(password);
    expect(result).toBe(expectedHash);
  });

  test("should produce different hashes for different passwords", async () => {
    const hash1 = await hashPassword("password123");
    const hash2 = await hashPassword("password124");
    expect(hash1).not.toBe(hash2);
  });
});
