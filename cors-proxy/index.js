const express = require("express");
const corsAnywhere = require("cors-anywhere");

const app = express();

corsAnywhere(app, {
  originWhitelist: [], // allow all
  requireHeader: [],
  removeHeaders: ["cookie", "cookie2"],
  setHeader: (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
  },
});

module.exports = app; // IMPORTANT: export for Vercel serverless