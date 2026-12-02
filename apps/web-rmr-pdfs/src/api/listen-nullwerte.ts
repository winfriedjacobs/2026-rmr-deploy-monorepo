import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import type { Region } from "@packages/shared/common/constants/regions";
import { createDbService } from "@packages/shared/db/dbService";
import type {
  DistanzstellenRangeWithRegion,
  MessstellenRangeWithRegion,
} from "@packages/shared/db/dbTypes";
import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "~/api/authenticate/authMiddleware";

export const fetchNullwerteMessstellenForRangeServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    (messstellenRangeWithRegion: MessstellenRangeWithRegion) =>
      messstellenRangeWithRegion,
  )
  .handler(async ({ data: messstellenRangeWithRegion }) => {
    // regarding createDbService:
    // a) it is ok to "create" it here on each call, because it is a Singleton
    // b) it may not be called on the module level, because then it would happen
    //    in the browser context (which would break if we are accessing an SQLite database
    //    because in the browser there is no SQLite file).
    //    Instead it must run server side (here --> in a createServerFn() invocation)
    // c) Ann.: in a previous version it was called on the module level, which was no problem
    //    because it created an oracle-service, which is just a TypeScript object without file access
    const dbService = await createDbService(); // ok to "create" it here on each call, because it is a Singleton
    return await dbService.fetchNullwerteMesssungenForRange(
      messstellenRangeWithRegion,
    );
  });

export const fetchNullwerteDistanzStellenForRangeServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    (distanzstellenRangeWithRegion: DistanzstellenRangeWithRegion) =>
      distanzstellenRangeWithRegion,
  )
  .handler(async ({ data: distanzstellenRangeWithRegion }) => {
    // regarding createDbService:
    // a) it is ok to "create" it here on each call, because it is a Singleton
    // b) it may not be called on the module level, because then it would happen
    //    in the browser context (which would break if we are accessing an SQLite database
    //    because in the browser there is no SQLite file).
    //    Instead it must run server side (here --> in a createServerFn() invocation)
    // c) Ann.: in a previous version it was called on the module level, which was no problem
    //    because it created an oracle-service, which is just a TypeScript object without file access
    const dbService = await createDbService(); // ok to "create" it here on each call, because it is a Singleton
    return await dbService.fetchNullwerteDistanzForRange(
      distanzstellenRangeWithRegion,
    );
  });

export const fetchNullwerteMessstellenForRegionServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    (options: { messtyp: DmsOrSdm | null; region: Region | null }) => options,
  )
  .handler(async ({ data: { messtyp, region } }) => {
    if (
      typeof messtyp === "undefined" ||
      messtyp === null ||
      typeof region === "undefined" ||
      region === null
    ) {
      return [];
    }
    // regarding createDbService:
    // a) it is ok to "create" it here on each call, because it is a Singleton
    // b) it may not be called on the module level, because then it would happen
    //    in the browser context (which would break if we are accessing an SQLite database
    //    because in the browser there is no SQLite file).
    //    Instead it must run server side (here --> in a createServerFn() invocation)
    // c) Ann.: in a previous version it was called on the module level, which was no problem
    //    because it created an oracle-service, which is just a TypeScript object without file access
    const dbService = await createDbService(); // ok to "create" it here on each call, because it is a Singleton
    return await dbService.fetchNullwerteMessstellenForRegionFromDb(
      messtyp,
      region,
    );
  });

export const fetchNullwerteDistanzstellenForRegionServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((options: { region: Region | null }) => options)
  .handler(async ({ data: { region } }) => {
    if (typeof region === "undefined" || region === null) {
      return [];
    }
    // regarding createDbService:
    // a) it is ok to "create" it here on each call, because it is a Singleton
    // b) it may not be called on the module level, because then it would happen
    //    in the browser context (which would break if we are accessing an SQLite database
    //    because in the browser there is no SQLite file).
    //    Instead it must run server side (here --> in a createServerFn() invocation)
    // c) Ann.: in a previous version it was called on the module level, which was no problem
    //    because it created an oracle-service, which is just a TypeScript object without file access
    const dbService = await createDbService(); // ok to "create" it here on each call, because it is a Singleton
    return await dbService.fetchNullwerteDistanzstellenForRegionFromDb(region);
  });
