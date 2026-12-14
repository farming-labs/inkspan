# Changelog

## Unreleased

- Report unclosed inline JSX in a Setext heading as `MarkdownSyntaxError` when a bundler or test runner loads remark's development build, as 0.1.1 did. 0.1.2 threw remark's internal assertion there instead.

## 0.1.2

- Import unified, remark-parse, remark-gfm, and remark-mdx as dependencies instead of bundling a private copy of them, so an app that already uses remark loads one copy instead of two.

## 0.1.1

- Reduce startup time for the opt-in browser Wasm parser by copying the decoded engine bytes into a preallocated buffer.

## 0.1.0

- Publish the first stable release of `inkspan`. Install it with `npm install inkspan`. The browser Wasm parser remains opt-in through `experimental.wasm`.

## 0.1.0-beta.4

- Publish as `inkspan`. `@farming-labs/inkspan` receives no further releases; replace `@farming-labs/inkspan` with `inkspan` in dependencies and imports. The API is unchanged.

## 0.1.0-beta.3

- Preserve reference parser diagnostics when malformed JSX is read as text, including a stray `<` before a heading.

## 0.1.0-beta.2

- Return `MarkdownSyntaxError` for unclosed inline JSX in underlined headings on Node and browser Wasm.

## 0.1.0-beta.1

- Add `@farming-labs/inkspan/browser` with `createInkspan({ experimental: { wasm: true } })` for independently disposable browser Wasm parsers, asynchronous initialization, and synchronous parsing while preserving the default JavaScript path. Tracks [#1](https://github.com/farming-labs/inkspan/issues/1).
