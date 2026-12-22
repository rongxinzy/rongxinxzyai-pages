import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { buildCfWebAnalyticsTag } from "./scripts/lib/cf-analytics.mjs";

// dev 下把 /docs/*、/blog/* 请求分别交给 docs.html、blog.html
//（文档静态资源在 /docs-assets，不受影响）。
function spaDevRewrite(): Plugin {
  return {
    name: "spa-dev-rewrite",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = (req.url ?? "").split(/[?#]/, 1)[0];
        if (
          path === "/docs" ||
          path.startsWith("/docs/") ||
          path === "/en/docs" ||
          path.startsWith("/en/docs/")
        ) {
          req.url = "/docs.html";
        } else if (
          path === "/blog" ||
          (path.startsWith("/blog/") && path !== "/blog.html") ||
          path === "/en/blog" ||
          path.startsWith("/en/blog/")
        ) {
          req.url = "/blog.html";
        }
        next();
      });
    },
  };
}

function cfWebAnalytics(token: string | undefined): Plugin {
  const tag = buildCfWebAnalyticsTag(token);
  return {
    name: "cf-web-analytics",
    transformIndexHtml() {
      return tag ? [tag] : [];
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const cfAnalyticsToken =
    process.env.VITE_CF_WEB_ANALYTICS_TOKEN ?? env.VITE_CF_WEB_ANALYTICS_TOKEN;

  return {
    plugins: [
      react(),
      tailwindcss(),
      spaDevRewrite(),
      cfWebAnalytics(cfAnalyticsToken),
    ],
    appType: "mpa",
    server: {
      proxy: {
        "/api/release": {
          target: "https://www.rongxzyai.com",
          changeOrigin: true,
        },
        "/api/github": {
          target: "https://www.rongxzyai.com",
          changeOrigin: true,
        },
      },
    },
    build: {
      rollupOptions: {
        input: {
          home: fileURLToPath(new URL("./index.html", import.meta.url)),
          englishHome: fileURLToPath(
            new URL("./en/index.html", import.meta.url),
          ),
          enterprise: fileURLToPath(
            new URL("./enterprise/index.html", import.meta.url),
          ),
          englishEnterprise: fileURLToPath(
            new URL("./en/enterprise/index.html", import.meta.url),
          ),
          roadmap: fileURLToPath(
            new URL("./roadmap/index.html", import.meta.url),
          ),
          englishRoadmap: fileURLToPath(
            new URL("./en/roadmap/index.html", import.meta.url),
          ),
          changelog: fileURLToPath(
            new URL("./changelog/index.html", import.meta.url),
          ),
          englishChangelog: fileURLToPath(
            new URL("./en/changelog/index.html", import.meta.url),
          ),
          docs: fileURLToPath(new URL("./docs.html", import.meta.url)),
          blog: fileURLToPath(new URL("./blog.html", import.meta.url)),
        },
      },
    },
  };
});
