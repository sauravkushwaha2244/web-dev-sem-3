const express = require("express");
const api = require("./api");

const app = express();

app.use(express.json());

api(app);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});