const corsSettings = require("cors");
const { CORS_ORIGIN } = require("./env");

module.exports = corsSettings({
  origin: CORS_ORIGIN,
  credentials: true,
  methods: ["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"]
});
