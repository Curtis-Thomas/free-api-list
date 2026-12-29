import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin, runnerImport } from "vite";

const SITE_ORIGIN = "https://curtis-thomas.github.io/free-api-list";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// GitHub Pages only returns 200 for real files, even when 404.html loads the SPA.
function staticRoutes(): Plugin {
  let outDir = "dist";
  return {
    name: "static-routes",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const index = resolve(outDir, "index.html");
      if (!existsSync(index)) return;
      const html = readFileSync(index, "utf8");
      writeFileSync(resolve(outDir, "404.html"), html);

      function writePage(path: string, title: string, description: string) {
        const page = html
          .replace(
            /<title>.*?<\/title>/,
            () => `<title>${escapeHtml(title)} · Free API List</title>`,
          )
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            () => `<meta name="description" content="${escapeHtml(description)}" />`,
          );
        const dir = resolve(outDir, path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(resolve(dir, "index.html"), page);
      }

      // Resolve the workspace loader's TypeScript imports through Vite, not native Node.
      const { module: catalog } = await runnerImport<typeof import("@free-api-list/catalog/load")>(
        "@free-api-list/catalog/load",
        { configFile: false },
      );
      const { categories, apis } = catalog.loadCatalog();
      const sitemapPaths = ["", "tools/", "docs/"];

      for (const category of categories) {
        writePage(
          category.id,
          category.label,
          `Browse free ${category.label} APIs and test their endpoints in your browser.`,
        );
        sitemapPaths.push(`${category.id}/`);
      }
      for (const api of apis) {
        const apiPath = `${api.category}/${api.id}`;
        writePage(apiPath, api.name, api.description);
        sitemapPaths.push(`${apiPath}/`);
      }
      writePage(
        "tools",
        "Request tester",
        "Send HTTP requests with custom headers and parameters from your browser.",
      );
      writePage(
        "docs",
        "Documentation",
        "Learn how to use the API catalog, contribute an entry and set up the MCP server.",
      );

      const urlEntries = sitemapPaths.map(
        (path) => `  <url>\n    <loc>${escapeHtml(`${SITE_ORIGIN}/${path}`)}</loc>\n  </url>`,
      );
      writeFileSync(
        resolve(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries.join("\n")}\n</urlset>\n`,
        "utf8",
      );
      writeFileSync(
        resolve(outDir, "robots.txt"),
        `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`,
        "utf8",
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), staticRoutes()],
    base: env.VITE_BASE_PATH ?? "/",
    build: {
      target: "es2022",
      sourcemap: true,
    },
    test: {
      environment: "jsdom",
      setupFiles: ["./src/test/setup.ts"],
      globals: true,
      exclude: ["**/node_modules/**", "**/dist/**", "e2e/**"],
    },
  };
});
