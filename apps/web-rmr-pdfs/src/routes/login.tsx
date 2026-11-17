import {
  PATH_PREFIX_DOWNLOAD,
  PATH_PREFIX_MESSPROTOKOLLE_BLANKO,
} from "@packages/shared/common/constants/paths";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import type { SubmitEvent } from "react";
import { useState } from "react";
import { loginFn } from "~/api/authenticate/login";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { hashPassword } from "~/utils/hash";

type LoginSearch = {
  redirect?: string;
};

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    redirect: typeof search.redirect === "string" ? search.redirect : undefined,
  }),
  component: LoginComponent,
});

function LoginComponent() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [error, setError] = useState("");

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const username = form.username.value;
    const password = form.password.value;

    try {
      const hashedPassword = await hashPassword(password);
      await loginFn({ data: { username, password: hashedPassword } });

      const redirectTo = search.redirect ?? "/";

      if (
        redirectTo.startsWith(PATH_PREFIX_DOWNLOAD) ||
        redirectTo.startsWith(
          PATH_PREFIX_MESSPROTOKOLLE_BLANKO, // although it is handled by TanStack Router, we consider this route as an 'external' route
        )
      ) {
        // In this case we need a browser navigation to a ressource outside of the SPA routes.
        // The browser will then send an http request which will be handled by Nginx.
        window.location.assign(redirectTo);
        return;
      }

      await navigate({ to: redirectTo });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : typeof err === "string"
            ? err
            : "Login fehlgeschlagen",
      );
    }
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="username"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Username
              </label>
              <Input
                id="username"
                type="text"
                // value={"username"}
                // onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Password
              </label>
              <Input
                id="password"
                type="password"
                // value={"password"}
                // onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}
            <Button type="submit" className="w-full">
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
