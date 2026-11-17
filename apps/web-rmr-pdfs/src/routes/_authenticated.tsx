// src/routes/_authenticated.tsx
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { fetchUserFn } from "~/api/authenticate/login";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ location }) => {
    if (location.pathname === "/login") {
      return;
    }
    const user = await fetchUserFn();
    console.log(
      "user from session:",
      user,
      "location.pathname:",
      location.pathname,
    );
    if (!user) {
      throw redirect({
        to: "/login",
        search: {
          redirect: location.href,
        },
        reloadDocument: true,
      });
    }
    return; // { user };
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  return <Outlet />;
}
