import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import type { Region } from "@packages/shared/common/constants/regions";
import { createDbService } from "@packages/shared/db/dbService";
import { createServerFn } from "@tanstack/react-start";
import _ from "lodash";
import { authMiddleware } from "~/api/authenticate/authMiddleware";

export const fetchMessungenServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    ({
      messtyp,
      messstelle,
    }: {
      messtyp: DmsOrSdm;
      messstelle: number | null;
    }) => ({
      messtyp,
      messstelle,
    }),
  )
  .handler(async ({ data: { messtyp, messstelle } }) => {
    // regarding createDbService:
    // a) it is ok to "create" it here on each call, because it is a Singleton
    // b) it may not be called on the module level, because then it would happen
    //    in the browser context (which would break if we are accessing an SQLite database
    //    because in the browser there is no SQLite file).
    //    Instead, it must run server side (here --> in a createServerFn() invocation)
    // c) Ann.: in a previous version it was called on the module level, which was no problem
    //    because it created an oracle-service, which is just a TypeScript object without file access
    const dbService = await createDbService(); // TODO: hier weiter
    return await dbService.fetchMessungenFromDb(messtyp, messstelle);
  });

export const fetchProtokolleMessstellenForRegionServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    ({
      messtyp,
      region,
    }: {
      messtyp: DmsOrSdm | null;
      region: Region | null;
    }) => ({
      messtyp,
      region,
    }),
  )
  .handler(async ({ data: { messtyp, region } }) => {
    if (_.isNil(region)) {
      return [];
    }
    // regarding createDbService:
    // a) it is ok to "create" it here on each call, because it is a Singleton
    // b) it may not be called on the module level, because then it would happen
    //    in the browser context (which would break if we are accessing an SQLite database
    //    because in the browser there is no SQLite file).
    //    Instead, it must run server side (here --> in a createServerFn() invocation)
    // c) Ann.: in a previous version it was called on the module level, which was no problem
    //    because it created an oracle-service, which is just a TypeScript object without file access
    const dbService = await createDbService(); // ok to "create" it here on each call, because it is a Singleton
    return await dbService.fetchProtokollMessstellenForRegionFromDb(
      messtyp,
      region,
    );
  });
