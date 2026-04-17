const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors");

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "API is live",
  });
});

module.exports = app;
