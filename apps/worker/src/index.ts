//
// identisch mit queue_worker.ts
//

import { runWorker as runWorker_queue3 } from "~/queues/queue3-create-pdf/workers";

async function main() {
  // await runWorker_queue2();

  // // each job is processed by one worker exclusively:
  // await Promise.all(
  //     [
  //       runWorker_queue2(),
  //       runWorker_queue3()
  //     ]
  // );
  await runWorker_queue3();
}

await main();
