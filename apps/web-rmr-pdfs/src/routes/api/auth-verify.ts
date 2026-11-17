import { createFileRoute } from "@tanstack/react-router";
import { getUserFromRequest } from "~/api/authenticate/sessions";

/**
 *  used by nginx to authenticate requests for PDF files
 */
export const Route = createFileRoute("/api/auth-verify")({
  server: {
    handlers: {
      GET: async ({ _request }) => {
        const user = getUserFromRequest();
        if (user) {
          return new Response("OK", { status: 200 });
        }
        return new Response("Unauthorized", { status: 401 });
      },
    },
  },
});
