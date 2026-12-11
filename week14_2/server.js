require("dotenv").config();

const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const port = Number(process.env.PORT) || 3000;
const portfolioRoot = path.join(__dirname, "portfolio");
const portfolioFiles = new Map([
  ["/portfolio/", {
    path: path.join(portfolioRoot, "index.html"),
    contentType: "text/html; charset=utf-8"
  }],
  ["/portfolio/index.html", {
    path: path.join(portfolioRoot, "index.html"),
    contentType: "text/html; charset=utf-8"
  }],
  ["/portfolio/app.js", {
    path: path.join(portfolioRoot, "app.js"),
    contentType: "text/javascript; charset=utf-8"
  }],
  ["/portfolio/styles.css", {
    path: path.join(portfolioRoot, "styles.css"),
    contentType: "text/css; charset=utf-8"
  }],
  ["/portfolio/profile-photo.jpeg", {
    path: path.join(portfolioRoot, "profile-photo.jpeg"),
    contentType: "image/jpeg"
  }],
  ["/portfolio/profile-placeholder.svg", {
    path: path.join(portfolioRoot, "profile-placeholder.svg"),
    contentType: "image/svg+xml"
  }],
  ["/portfolio/README.md", {
    path: path.join(portfolioRoot, "README.md"),
    contentType: "text/markdown; charset=utf-8"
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
      serverTime: new Date().toISOString(),
      projects: [
        {
          title: "Node.js Portfolio API",
          description: "A small Node.js HTTP server that supplies profile and project details to this portfolio.",
          technologies: ["Node.js", "HTTP", "JSON"],
          sourceUrl: "https://github.com/aswin-wq/web-programming-202537244-/blob/main/week14_2/server.js"
        },
        {
          title: "Student Grade Calculator CLI",
          description: "A Node.js command-line tool that reads student scores, calculates grades, and writes the results to JSON.",
          technologies: ["Node.js", "File system", "CLI"],
          sourceUrl: "https://github.com/aswin-wq/web-programming-202537244-/tree/main/week14_2"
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
