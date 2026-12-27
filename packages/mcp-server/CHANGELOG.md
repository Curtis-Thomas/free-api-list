# @free-api-list/mcp-server

## 0.2.2

### Patch Changes

- Updated dependencies [[`83092fe`](https://github.com/Curtis-Thomas/free-api-list/commit/83092fedc5a0bcc7e434b5637f58120fa40ed73c)]:
  - @free-api-list/catalog@0.1.2

## 0.2.1

### Patch Changes

- [#243](https://github.com/Curtis-Thomas/free-api-list/pull/243) [`eff3586`](https://github.com/Curtis-Thomas/free-api-list/commit/eff3586f7a2843b5584ed4efdfe5b36c1fb464ab) Thanks [@flaviomartil](https://github.com/flaviomartil)! - Add mcpName for the MCP Registry

- [#242](https://github.com/Curtis-Thomas/free-api-list/pull/242) [`13b4aa2`](https://github.com/Curtis-Thomas/free-api-list/commit/13b4aa2321d57dc2c4f37e697eda50efeaf40a67) Thanks [@dipesh-singh07](https://github.com/dipesh-singh07)! - Add npm search keywords.
- Updated dependencies [[`13b4aa2`](https://github.com/Curtis-Thomas/free-api-list/commit/13b4aa2321d57dc2c4f37e697eda50efeaf40a67)]:
  - @free-api-list/catalog@0.1.1

## 0.2.0

### Minor Changes

- [#208](https://github.com/Curtis-Thomas/free-api-list/pull/208) [`a04c019`](https://github.com/Curtis-Thomas/free-api-list/commit/a04c019e845fb473af4c69714178509cf3fad53f) Thanks [@luxiaoyu070](https://github.com/luxiaoyu070)! - Add the `random_api` tool to pick one API summary from the catalog or a specific category.

## 0.1.0

### Minor Changes

- [#161](https://github.com/Curtis-Thomas/free-api-list/pull/161) [`214b279`](https://github.com/Curtis-Thomas/free-api-list/commit/214b2792f33c4a6155ea1d3b64f9716479060e38) Thanks [@Curtis-Thomas](https://github.com/Curtis-Thomas)! - First public release. `npx -y @free-api-list/mcp-server` starts an MCP server over stdio with four tools (`list_apis`, `search_apis`, `get_api`, `suggest_apis_for_task`) backed by the free-api-list catalog. `@free-api-list/catalog` ships the catalog JSON, its Zod schema and a loader, and is what the server reads at runtime.

### Patch Changes

- Updated dependencies [[`214b279`](https://github.com/Curtis-Thomas/free-api-list/commit/214b2792f33c4a6155ea1d3b64f9716479060e38)]:
  - @free-api-list/catalog@0.1.0
