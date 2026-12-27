import { expect, test } from "./fixtures";

test.use({ javaScriptEnabled: false });

test("deep links have page metadata before React loads", async ({ page }) => {
  for (const { path, title, description } of [
    { path: "art-design", title: "Art & Design", description: /Art & Design/ },
    { path: "books/gutendex", title: "Gutendex", description: /Project Gutenberg/ },
    { path: "tools", title: "Request tester", description: /HTTP/ },
    { path: "docs", title: "Documentation", description: /catalog/ },
  ]) {
    await page.goto(`${path}/index.html`);
    await expect(page).toHaveTitle(`${title} · Free API List`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
  }
});
