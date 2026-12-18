import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { execFileSync } from "child_process";
import tailwindcss from "@tailwindcss/vite";

const get_url = "../BackEnd/get_route.py";
const post_url = "../BackEnd/post_route.py";
// https://vite.dev/config/

export default defineConfig({
  plugins: [
    react(),

    {
      name: "python-bridge",
      configureServer(server) {
        server.middlewares.use("/v1/api/py_backend", (req, res) => {
          res.setHeader("Content-Type", "application/json");

          if (req.method === "GET") {
            try {
              const output = execFileSync("python3", [get_url], {
                encoding: "utf8",
              });
              res.end(output);
            } catch (error) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: error.message }));
            }
          } else if (req.method === "POST") {
            let body = "";

            req.on("data", (chunk) => {
              body += chunk;
            });

            req.on("end", () => {
              try {
                const output = execFileSync("python3", [post_url], {
                  encoding: "utf8",
                  input: body,
                });
                res.end(output);
              } catch (error) {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: error.message }));
              }
            });
          }
        });
      },
    },
    tailwindcss(),
  ],
});
