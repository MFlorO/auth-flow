const server = require("./app");
const { PORT } = require("./config/env");

server.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT} (${process.env.NODE_ENV})`);
});
