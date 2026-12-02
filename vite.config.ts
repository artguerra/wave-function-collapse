import path from "path";
import type { Plugin } from "vite";

const base = "/wave-function-collapse/";

const redirectNoTrailingSlash: Plugin = {
  name: "redirect-no-trailing-slash",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [pathname, query] = (req.url ?? "").split("?");
      if (pathname === base.slice(0, -1)) {
        res.writeHead(301, { Location: query ? `${base}?${query}` : base });
        res.end();
        return;
      }
      next();
    });
  },
};

export default {
  base,
  plugins: [redirectNoTrailingSlash],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src/"),
      "@assets": path.resolve(__dirname, "./assets/"),
    }
  },
};
