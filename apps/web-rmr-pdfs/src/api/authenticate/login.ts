// app/utils/authFn.ts
import { createServerFn } from "@tanstack/react-start";
import { checkCredentials } from "~/api/authenticate/auth";
import {
  clearSessionCookie,
  getUserFromRequest,
  setSessionCookie,
} from "./sessions";

// Get logged-in user
export const fetchUserFn = createServerFn({ method: "POST" }).handler(
  async () => {
    return getUserFromRequest();
  },
);

// Login
export const loginFn = createServerFn({ method: "POST" })
  .validator((data: { username: string; password: string }) => data)
  .handler(async ({ data }) => {
    // Replace with real database lookup & bcrypt verify
    console.log("login data", data);
    const { username, password } = data;

    const authenticationResult = await checkCredentials({ username, password });

    // if (data.username === "admin" && data.pass === "geheim") {
    if (authenticationResult.success) {
      const user = { id: `id-${undefined}`, username: data.username };
      setSessionCookie(user);
      return { success: true, user };
    }

    throw new Error("Invalid credentials");
  });

// Logout
export const logoutFn = createServerFn({ method: "POST" }).handler(async () => {
  clearSessionCookie();
  return { success: true };
});
