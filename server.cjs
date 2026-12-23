const http = require("node:http"),
  fs = require("node:fs"),
  { DatabaseSync } = require("node:sqlite");
process.chdir(__dirname);
require("esbuild").buildSync({
  entryPoints: ["app.jsx"],
  bundle: true,
  minify: true,
  outfile: "public/app.js",
});
const db = new DatabaseSync(process.env.CRM_DB || "futai.sqlite");
db.exec(
  "CREATE TABLE IF NOT EXISTS crm(id INTEGER PRIMARY KEY, version INTEGER, body TEXT)",
);
db.prepare("INSERT OR IGNORE INTO crm VALUES(1,0,null)").run();
const port = Number(process.env.PORT || 3100);
http
  .createServer(async (req, res) => {
    const send = (code, data, type = "application/json") => {
      res.writeHead(code, {
        "Content-Type": type + "; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end(data);
    };
    try {
      if (
        !["localhost:" + port, "127.0.0.1:" + port].includes(req.headers.host)
      )
        return send(403);
      if (req.url === "/api") {
        if (req.method === "GET")
          return send(
            200,
            JSON.stringify(db.prepare("SELECT * FROM crm").get()),
          );
        if (
          req.method !== "PUT" ||
          req.headers["content-type"] !== "application/json" ||
          req.headers.origin !== "http://" + req.headers.host
        )
          return send(403);
        let raw = "";
        req.setEncoding("utf8");
        for await (const part of req) {
          raw += part;
          if (raw.length > 15000000) return send(413);
        }
        const { version, data } = JSON.parse(raw);
        if (!data?.customers || !data?.orders) return send(400);
        return send(
          db
            .prepare("UPDATE crm SET version=version+1,body=? WHERE version=?")
            .run(JSON.stringify(data), version).changes
            ? 200
            : 409,
        );
      }
      if (/^\/flags\/[a-z]{2}\.svg$/.test(req.url))
        return send(
          200,
          fs.readFileSync(
            "node_modules/flag-icons/flags/4x3/" + req.url.slice(7),
          ),
          "image/svg+xml",
        );
      const type = {
        "/": "text/html",
        "/app.js": "text/javascript",
        "/app.css": "text/css",
      }[req.url];
      if (typeof type !== "string") return send(404);
      send(
        200,
        fs.readFileSync("public" + (req.url === "/" ? "/index.html" : req.url)),
        type,
      );
    } catch {
      send(400);
    }
  })
  .listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port));
