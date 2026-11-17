import type {
  Queue3Payload,
  Queue3WorkerResult,
} from "@apps/worker/queues/queue3-create-pdf/interfaces";
import { addJobToQueue3AndReturn } from "@apps/worker/queues/queue3-create-pdf/jobs";
import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "~/api/authenticate/authMiddleware";

export const addJobToQueue3ServerFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((payload: Queue3Payload) => payload)
  .handler(async ({ data: payload }): Promise<Queue3WorkerResult> => {
    return await addJobToQueue3AndReturn(payload);
  });
