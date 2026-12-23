import { defineConfig } from "vite";
import { standalone, teamFile } from "./scripts/team.js";
export default defineConfig({
  base: "./",
  plugins: [
    {
      name: "team-download",
      configureServer(server) {
        server.middlewares.use("/" + teamFile, async (req, res, next) => {
          try {
            const body = await standalone();
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.setHeader("Cache-Control", "no-store");
            res.end(body);
          } catch (error) {
            next(error);
          }
        });
      },
    },
  ],
});
