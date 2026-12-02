import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import type { Region } from "@packages/shared/common/constants/regions";
import { createDbService } from "@packages/shared/db/dbService";
import type {
  DistanzstellenRangeWithRegionAndFromDate,
  MessstellenRangeWithRegionAndFromDate,
} from "@packages/shared/db/dbTypes";
import { createServerFn } from "@tanstack/react-start";
import _ from "lodash";
import { authMiddleware } from "~/api/authenticate/authMiddleware";

export const fetchMesswerteDistanzstellenForRegionServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((options: { region: Region | null }) => options)
  .handler(async ({ data: { region } }) => {
    if (_.isNil(region)) {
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
    return await dbService.fetchMesswerteDistanzstellenForRegionFromDb(region);
  });

export const fetchMesswerteDistanzStellenForRangeServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    (
      distanzstellenRangeWithRegionAndFromDate: DistanzstellenRangeWithRegionAndFromDate,
    ) => distanzstellenRangeWithRegionAndFromDate,
  )
  .handler(async ({ data: distanzstellenRangeWithRegionAndFromDate }) => {
    // regarding createDbService:
    // a) it is ok to "create" it here on each call, because it is a Singleton
    // b) it may not be called on the module level, because then it would happen
    //    in the browser context (which would break if we are accessing an SQLite database
    //    because in the browser there is no SQLite file).
    //    Instead it must run server side (here --> in a createServerFn() invocation)
    // c) Ann.: in a previous version it was called on the module level, which was no problem
    //    because it created an oracle-service, which is just a TypeScript object without file access
    const dbService = await createDbService(); // ok to "create" it here on each call, because it is a Singleton
    return await dbService.fetchMesswerteDistanzForRange(
      distanzstellenRangeWithRegionAndFromDate,
    );
  });

export const fetchMesswerteMessstellenForRangeServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    (
      messstellenRangeWithRegionAndFromDate: MessstellenRangeWithRegionAndFromDate,
    ) => messstellenRangeWithRegionAndFromDate,
  )
  .handler(async ({ data: messstellenRangeWithRegionAndFromDate }) => {
    // regarding createDbService:
    // a) it is ok to "create" it here on each call, because it is a Singleton
    // b) it may not be called on the module level, because then it would happen
    //    in the browser context (which would break if we are accessing an SQLite database
    //    because in the browser there is no SQLite file).
    //    Instead it must run server side (here --> in a createServerFn() invocation)
    // c) Ann.: in a previous version it was called on the module level, which was no problem
    //    because it created an oracle-service, which is just a TypeScript object without file access
    const dbService = await createDbService(); // ok to "create" it here on each call, because it is a Singleton
    return await dbService.fetchProtokollMessungenForRange(
      messstellenRangeWithRegionAndFromDate,
      true,
    );
  });

export const fetchMesswerteMessstellenForRegionServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    (options: { messtyp: DmsOrSdm | null; region: Region | null }) => options,
  )
  .handler(async ({ data: { messtyp, region } }) => {
    if (_.isNil(messtyp) || _.isNil(region)) {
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
