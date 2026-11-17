import { QueryClientProvider } from "@tanstack/react-query";
import {
  createRootRoute,
  HeadContent,
  Scripts,
  useMatchRoute,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import type * as React from "react";
import { AppSidebar } from "~/components/app-sidebar";
import { DefaultCatchBoundary } from "~/components/DefaultCatchBoundary";
import { NotFound } from "~/components/NotFound";
import { SidebarProvider } from "~/components/ui/sidebar";
import { TooltipProvider } from "~/components/ui/tooltip";
import appCss from "~/styles/app.css?url";
import { queryClient } from "~/utils/queryClient";
import { seo } from "~/utils/seo";

export const Route = createRootRoute({
  context: () => ({
    queryClient,
  }),

  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      ...seo({
        title: "RMR GmbH | DMS SDM PDFs",
        description: "RMR GmbH | DMS SDM PDFs",
      }),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/favicon-32x32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: "/favicon-16x16.png",
      },
      { rel: "manifest", href: "/site.webmanifest", color: "#fffff" },
      { rel: "icon", href: "/favicon.ico" },
    ],
    scripts: [
      {
        src: "/customScript.js",
        type: "text/javascript",
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const matchRoute = useMatchRoute();
  const isLoginPage = matchRoute({ to: "/login" });

  if (isLoginPage) {
    return (
      <html lang="de">
        <head title="RMR PDFs">
          <HeadContent />
        </head>
        <body>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>{children}</TooltipProvider>
          </QueryClientProvider>
          <TanStackRouterDevtools position="bottom-right" />
          <Scripts />
        </body>
      </html>
    );
  }

  return (
    <html lang="de">
      <head title="RMR PDFs">
        <HeadContent />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <SidebarProvider
              style={
                {
                  "--sidebar-width": "15rem",
                  "--sidebar-width-mobile": "15rem",
                } as React.CSSProperties
              }
            >
              <AppSidebar />
              <div className="flex flex-col flex-1">
                <div className="flex flex-1 flex-col gap-4 p-4">{children}</div>
              </div>
            </SidebarProvider>
          </TooltipProvider>
        </QueryClientProvider>
        <TanStackRouterDevtools position="bottom-right" />
        <Scripts />
      </body>
    </html>
  );
}
