require("dotenv").config();

const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const port = Number(process.env.PORT) || 3000;

const server = http.createServer(async (request, response) => {
  const { pathname } = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === "GET" && pathname === "/") {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Welcome");
    return;
  }

  if (request.method === "GET" && pathname === "/time") {
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ time: new Date().toISOString() }));
    return;
  }

  if (request.method === "GET" && pathname === "/data") {
    try {
      const contents = await fs.readFile(path.join(__dirname, "data.json"), "utf8");
      const data = JSON.parse(contents);

      response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify(data));
    } catch (error) {
      console.error("Unable to read data.json:", error);
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Internal Server Error");
    }
    return;
  }

  response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("Not Found");
});

server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
