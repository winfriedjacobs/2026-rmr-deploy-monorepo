// app/utils/session.ts
import {
  getRequestHeader,
  setResponseHeader,
} from "@tanstack/react-start/server";
import * as parseCookie from "cookie"; // standard cookie package: npm i cookie

const COOKIE_NAME = "dms_sdm_auth_session";

// Sets HTTP-Only Cookie on the response
export function setSessionCookie(user: { id: string; username: string }) {
  const payload = JSON.stringify({
    user,
    exp: Date.now() + 1000 * 60 * 60 * 24,
  });
  const token = Buffer.from(payload).toString("base64");

  const cookieValue = parseCookie.serialize(COOKIE_NAME, token, {
    httpOnly: true,

    secure: process.env.NODE_ENV === "production", // https only?
    // secure: true, // https only?
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 2, // 2 hours
  });

  // TanStack Start server utility
  setResponseHeader("Set-Cookie", cookieValue);
}

// Clears cookie
export function clearSessionCookie() {
  const cookieValue = parseCookie.serialize(COOKIE_NAME, "", {
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });

  setResponseHeader("Set-Cookie", cookieValue);
}

// Extracts user from incoming request Cookie header
export function getUserFromRequest(): { id: string; username: string } | null {
  // TanStack Start server utility to get incoming headers
  const cookieHeader = getRequestHeader("cookie");
  if (!cookieHeader) return null;

  const cookies = parseCookie.parse(cookieHeader);
  const token = cookies[COOKIE_NAME];
  if (!token) return null;

  try {
    const payload = JSON.parse(Buffer.from(token, "base64").toString("utf-8"));
    if (payload.exp < Date.now()) return null;
    return payload.user;
  } catch {
    return null;
  }
}
