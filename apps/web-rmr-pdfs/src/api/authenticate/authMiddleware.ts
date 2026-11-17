import { createMiddleware } from "@tanstack/react-start";
import { getUserFromRequest } from "~/api/authenticate/sessions";

export const authMiddleware = createMiddleware().server(async ({ next }) => {
  const user = getUserFromRequest();

  if (!user) {
    throw new Error("Unauthorized");
  }

  // Passes the validated user context to the serverFn handler
  return next({
    context: { user },
  });
});
