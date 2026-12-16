const { MongoClient } = require("mongodb");
const createApp = require("./app");

async function start() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/experiment10";
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  const port = Number(process.env.PORT || 3000);
  const server = createApp(client.db()).listen(port, "127.0.0.1", () => {
    console.log("Student API running at http://127.0.0.1:" + server.address().port);
  });
  server.on("error", async (err) => {
    console.error("Cannot start HTTP server", err.code);
    await client.close();
    process.exitCode = 1;
  });
  function stop() {
    server.close(() => client.close());
  }
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}

start().catch((err) => {
  console.error("Startup failed. Check MongoDB and .env settings.", err.name);
  process.exitCode = 1;
});
