const http = require("http");
const fs= require("fs");

const PORT =process.env.PORT || 2000;
const hostname = "0.0.0.0";
const home = fs.readFileSync("index.html", "utf-8");



const server = http.createServer((req, res) => {
  if(req.url ==="/") {
    return res.end(home);
  }
  if(req.url ==="/about") {
   return res.end("<h1>Welcome to the about Page</h1>");
  }
  if(req.url ==="/service") {
   return res.end("<h1>Welcome to the service Page</h1>");
  }
  if(req.url ==="/contact") {
   return res.end("<h1>Welcome to the contact Page</h1>");
  }
  else{
   return res.end("<h1>PAGE NOT FOUND</h1>");
  }
});

server.listen(PORT, hostname, () => {
  console.log(`Server is running on http://${hostname}:${PORT}`);
});
