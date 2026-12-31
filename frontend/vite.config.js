import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { createDatasheetAiHandler } from "./api/datasheet-ai.js";

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 100_000) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve(raw);
      }
    });
    req.on("error", reject);
  });
}

function datasheetAiDevPlugin() {
  return {
    name: "naemcon-datasheet-ai-dev-api",
    configureServer(server) {
      const mode = server.config.mode || "development";
      const rootDir = server.config.root || process.cwd();
      const handler = createDatasheetAiHandler((key) => {
        const freshEnv = loadEnv(mode, rootDir, "");
        return process.env[key] || freshEnv[key] || "";
      });

      server.middlewares.use("/api/datasheet-ai", async (req, res, next) => {
        if (req.url && req.url !== "/" && !req.url.startsWith("/?")) {
          return next();
        }
        try {
          req.body = await readJsonBody(req);
        } catch {
          res.statusCode = 413;
          res.setHeader("Content-Type", "application/json");
          return res.end(JSON.stringify({ error: "Payload too large." }));
        }

        const wrappedRes = {
          setHeader: (name, value) => res.setHeader(name, value),
          status(code) {
            res.statusCode = code;
            return wrappedRes;
          },
          json(payload) {
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(payload));
          },
        };

        await handler(req, wrappedRes);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), datasheetAiDevPlugin()],
  server: {
    port: 5173,
    open: true,
  },
});
