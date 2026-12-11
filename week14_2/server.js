require("dotenv").config();

const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const port = Number(process.env.PORT) || 3000;
const projectRoot = path.resolve(__dirname, "..");
const portfolioFiles = new Map([
  ["/portfolio/", {
    path: path.join(projectRoot, "week10_1", "portfolio.html"),
    contentType: "text/html; charset=utf-8"
  }],
  ["/portfolio/styles.css", {
    path: path.join(projectRoot, "week10_1", "styles.css"),
    contentType: "text/css; charset=utf-8"
  }],
  ["/portfolio/profile-placeholder.svg", {
    path: path.join(projectRoot, "week10_1", "profile-placeholder.svg"),
    contentType: "image/svg+xml"
  }]
]);

const server = http.createServer(async (request, response) => {
  const { pathname } = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === "GET" && pathname === "/") {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Welcome");
    return;
  }

  if (request.method === "GET" && pathname === "/portfolio") {
    response.writeHead(302, { Location: "/portfolio/" });
    response.end();
    return;
  }

  if (request.method === "GET" && portfolioFiles.has(pathname)) {
    const file = portfolioFiles.get(pathname);

    try {
      const contents = await fs.readFile(file.path);
      response.writeHead(200, { "Content-Type": file.contentType });
      response.end(contents);
    } catch (error) {
      console.error(`Unable to serve ${pathname}:`, error);
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Internal Server Error");
    }
    return;
  }

  if (request.method === "GET" && pathname === "/api/portfolio") {
    const portfolio = {
      name: "Khanal Aswin",
      studentId: "202537244",
      projects: [
        {
          title: "Node.js HTTP Server",
          description: "A built-in HTTP server with dotenv configuration and JSON routes."
        },
        {
          title: "Student Grade Calculator",
          description: "A command-line tool that calculates averages and writes grade results to JSON."
        }
      ]
    };

    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(portfolio));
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
