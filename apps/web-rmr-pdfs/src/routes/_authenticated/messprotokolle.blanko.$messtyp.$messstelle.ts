import { DMS_SDM } from "@packages/shared/common/constants/dmsOrSdm";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { z } from "zod";
import { getUserFromRequest } from "~/api/authenticate/sessions";
import { createFileName } from "~/messprotokolle/downloadFilename";
import { createPdfContent } from "~/messprotokolle/pdf-creation/createPdfContent";

const paramsSchema = z.object({
  messtyp: z.enum(DMS_SDM),
  messstelle: z.coerce.number(),
});

export const Route = createFileRoute(
  `/_authenticated/messprotokolle/blanko/$messtyp/$messstelle`, // here I can not replace "/messprotokolle/blanko" with PATH_PREFIX_MESSPROTOKOLLE_BLANKO
)({
  params: {
    parse: (params) => paramsSchema.parse(params),
    stringify: (params) => ({
      messtyp: params.messtyp ?? "",
      messstelle: `${params.messstelle ?? ""}`,
    }),
  },
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        // check for authentication!
        const user = getUserFromRequest();
        if (!user) {
          const url = new URL(request.url);
          throw redirect({
            to: "/login",
            search: {
              // redirect: url.pathname,
              redirect: [url.pathname, url.search]
                .filter((part) => Boolean(part)) // in case url.search is empty, we don't need to include it with a '?'
                .join("?"),
            },
            reloadDocument: true,
          });
          // alternatively we could return a 401 Unauthorized response
          // return new Response(JSON.stringify({error: "Unauthorized"}), {
          //   status: 401,
          //   headers: {
          //     "Content-Type": "application/json",
          //   },
          // });
        }

        const validatedParams = paramsSchema.safeParse(params);
        if (!validatedParams.success) {
          return new Response(JSON.stringify(validatedParams.error), {
            status: 400,
          });
        }

        const pdfContent = await createPdfContent(
          validatedParams.data.messstelle,
          validatedParams.data.messtyp,
        );

        const downloadFilename = createFileName(
          validatedParams.data.messtyp,
          validatedParams.data.messstelle,
        );
        return new Response(pdfContent as unknown as BodyInit, {
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `inline; filename="${downloadFilename}"`,
          },
        });
      },
    },
  },
});
