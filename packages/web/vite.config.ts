import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin, runnerImport } from "vite";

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
      for (const category of categories) {
        writePage(
          category.id,
          category.label,
          `Browse free ${category.label} APIs and test their endpoints in your browser.`,
        );
      }
      for (const api of apis) {
        writePage(`${api.category}/${api.id}`, api.name, api.description);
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
