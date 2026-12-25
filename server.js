const http = require("http");
const express = require("express");
const { server: wisp } = require("@mercuryworkshop/wisp-js/server");

const app = express();
const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.status(200).send("Wisp relay is running.");
});

const httpServer = http.createServer(app);

httpServer.on("upgrade", (req, socket, head) => {
  wisp.routeRequest(req, socket, head);
});

httpServer.listen(PORT, "0.0.0.0", () => {
  console.log(`Relay listening on 0.0.0.0:${PORT}`);
});
