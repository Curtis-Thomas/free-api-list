# @free-api-list/catalog

## 0.1.2

### Patch Changes

- [#279](https://github.com/Curtis-Thomas/free-api-list/pull/279) [`83092fe`](https://github.com/Curtis-Thomas/free-api-list/commit/83092fedc5a0bcc7e434b5637f58120fa40ed73c) Thanks [@Curtis-Thomas](https://github.com/Curtis-Thomas)! - Point the AmiiboAPI entry at amiiboapi.org. The original amiiboapi.com API has shut down, and its docs URL now serves unrelated spam.

## 0.1.1

### Patch Changes

- [#242](https://github.com/Curtis-Thomas/free-api-list/pull/242) [`13b4aa2`](https://github.com/Curtis-Thomas/free-api-list/commit/13b4aa2321d57dc2c4f37e697eda50efeaf40a67) Thanks [@dipesh-singh07](https://github.com/dipesh-singh07)! - Add npm search keywords.

## 0.1.0

### Minor Changes

- [#161](https://github.com/Curtis-Thomas/free-api-list/pull/161) [`214b279`](https://github.com/Curtis-Thomas/free-api-list/commit/214b2792f33c4a6155ea1d3b64f9716479060e38) Thanks [@Curtis-Thomas](https://github.com/Curtis-Thomas)! - First public release. `npx -y @free-api-list/mcp-server` starts an MCP server over stdio with four tools (`list_apis`, `search_apis`, `get_api`, `suggest_apis_for_task`) backed by the free-api-list catalog. `@free-api-list/catalog` ships the catalog JSON, its Zod schema and a loader, and is what the server reads at runtime.
