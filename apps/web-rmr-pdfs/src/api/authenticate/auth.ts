import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

export interface Credentials {
  username: string;
  password: string; // This field now contains SHA-256 hashes
}

let CREDENTIALS: Credentials[] = [];

/**
 * Loads users from the credentials.yml file.
 * This function can use Nitro's storage if available, or fall back to direct file reading.
 */
export async function loadUsers() {
  try {
    let content: string | null = null;

    try {
      // @ts-expect-error - useStorage is a Nitro global
      const storage = typeof useStorage === "function" ? useStorage : undefined;
      if (storage) {
        content =
          await storage("assets:credentials").getItem("credentials.yml");
      }
    } catch (_e) {
      // Fallback to fs
    }

    if (!content) {
      const filePath = path.resolve(process.cwd(), "assets/credentials.yml");
      if (fs.existsSync(filePath)) {
        content = fs.readFileSync(filePath, "utf8");
      }
    }

    if (content) {
      const data = yaml.load(content) as { users: Credentials[] };
      CREDENTIALS = data.users || [];
      console.info(
        `Successfully loaded ${CREDENTIALS.length} credentials into CREDENTIALS variable.`,
      );
    } else {
      console.warn(
        "Could not find credentials.yml in [Nitro storage] or filesystem.",
      );
    }
  } catch (error) {
    console.error("Error loading credentials.yml:", error);
  }
}

// Initial load for server-side
if (typeof window === "undefined") {
  loadUsers().catch(console.error);
}

type LoginServerFnResult = {
  success: boolean;
  username?: string;
};

export async function checkCredentials({
  username,
  password,
}: Credentials): Promise<LoginServerFnResult> {
  // Safety check if CREDENTIALS are empty
  if (CREDENTIALS.length === 0) {
    await loadUsers();
  }

  const user = CREDENTIALS.find(
    (u) => u.username === username && u.password === password,
  );

  if (user) {
    return { success: true, username: user.username };
  }
  return { success: false };
}
