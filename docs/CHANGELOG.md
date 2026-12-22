# Changelog

## Unreleased

## 1.0.2

- Pin `casper-rust-wasm-sdk` to branch `2.2.4`, `casper-types` to casper-node tag `v2.2.4` (crate 8.0.0), and `casper-client` to `v2.2.4`.
- After a successful put, wait failures keep the submitted transaction hash in the error.
- Browser WASM init rejects a second overlapping call that supplies a different module.
- `make pack` and pack CI pin Binaryen `version_134.a` (`wasm-opt` 134) so wasm-pack does not use its vendored optimizer.
- Dependabot floors landed on `dev` since 1.0.1.

## 1.0.1

- Patch release to rebuild Hub and GHCR images from current `dev`
- Dependency floors landed on `dev` since 1.0.0

## 1.0.0

- Unified `ceps-client` facades for CEP-18, CEP-78, CEP-85, and CEP-95 on `casper-rust-wasm-sdk` 2.2.x
- Clap CLI `ceps-client-cli`, MCP `ceps-rust-ts-client-mcp`, `ceps-client-wasm` JS packs, NCTL live tests, tip contract WASM staging
- CI: `ci-test`, `nightly-test`, Pages, Hub/GHCR CLI images, GitHub Release assets
- Docs hub with per-CEP closets, SDK dependency note, security policy
