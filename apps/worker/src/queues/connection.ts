import IORedis from "ioredis";

/*
  // A) create a queue with a non-shared connection, which is handled/closed by BullMQ iteself:

  const myQueue = new Queue(QUEUE_ADD_PDF_FOR_MESSUNG_IF_NOT_EXISTS, {
    connection: connectionOptions,
  });

  // B) create a queue with a shared connection, which has to be closed explicitly:
  const myQueue = new Queue(QUEUE_ADD_PDF_FOR_MESSUNG_IF_NOT_EXISTS, {
    connection: connection,
  });
  // later / at the end of the process:
  closeConnection();

  Pros and Cons
   ╭─────────────────────┬────────────────────────────────────────┬────────────────────────────────────────────────────────────────────────╮
   │ Feature             │ Shared Connection Current              │ Non-Shared Connection                                                  │
   ├─────────────────────┼────────────────────────────────────────┼────────────────────────────────────────────────────────────────────────┤
   │ Cleanup             │ Manual connection.quit()               │ Automatic queue.close()                                                │
   │ Resource Efficiency │ High uses 1 connection for everything  │ Lower each instance opens its own connection                           │
   │ Connection Limits   │ Safe easy to control total connections │ Risk of hitting Redis maxclients limit if you have many queues/workers │
   │ Lifecycle           │ Managed by your application            │ Managed by BullMQ                                                      │
   ╰─────────────────────┴────────────────────────────────────────┴────────────────────────────────────────────────────────────────────────╯

   Recommendation
   • Use Non-Shared if you have a simple script or just a few queues. It simplifies cleanup and prevents the "hanging process" issue without extra
   boilerplate.
   • Keep Shared if you are running a high-scale worker process that handles many different queues and you want to minimize the number of open TCP
   connections to Redis.

*/

// non-shared connection:
export const connectionOptions = {
  host: process.env.REDIS_HOST ?? "localhost",
  port: parseInt(process.env.REDIS_PORT ?? "6379", 10),
  maxRetriesPerRequest: null,
};

// shared connection:
// (if this is created, it has to be closed explicitly)
export const connection = new IORedis(connectionOptions);

// it's necessary to clase the connection explicitly when we have a shared connection
export async function closeConnection() {
  await connection.quit();
}
