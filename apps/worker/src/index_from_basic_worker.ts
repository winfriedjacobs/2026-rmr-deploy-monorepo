console.log("Worker application started...");

const interval = setInterval(() => {
  console.log(
    `[${new Date().toISOString()}] Worker performing periodic task...`,
  );
}, 5000);

process.on("SIGINT", () => {
  clearInterval(interval);
  console.log("Worker application shutting down...");
  process.exit(0);
});
