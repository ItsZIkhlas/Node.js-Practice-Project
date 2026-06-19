const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Joined Server, Welcome to our homepage!");
  }
  if (req.url === "/about") {
    res.end("Welcome to our About!");
  }
  res.end(`
        <h1 style="text-align: center;">Page Not Found! 404</h1>
        <a href="/">Get back home now</a>
        `);
});

server.listen(5000);

