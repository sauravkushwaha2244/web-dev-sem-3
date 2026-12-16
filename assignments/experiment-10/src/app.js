const express = require("express");
const students = require("./students");

function createApp(db) {
  const app = express();
  app.use((req, res, next) => {
    console.log(req.method, req.path);
    next();
  });
  app.use(express.json({ limit: "8kb" }));
  app.get("/", (req, res) => res.json({ experiment: 10, students: "/students" }));
  app.use("/students", students(db));
  app.use((req, res) => res.status(404).json({ message: "Route not found" }));
  app.use((err, req, res, next) => {
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) console.error(err.name);
    res.status(status).json({ message: status === 500 ? "Server error" : "Invalid request body" });
  });
  return app;
}

module.exports = createApp;
