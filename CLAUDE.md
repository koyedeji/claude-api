# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose

A learning repo that follows the Anthropic Academy course "Building with the Claude API". Each lesson is a standalone, numbered TypeScript script at the repo root (e.g. `01-make-request.ts`), with study notes kept in a markdown file of the same name under `note/` (e.g. `note/01-make-request.md`).

## Commands

- Run a lesson: `npm run 01-making-request` (each lesson has an npm script of its own that runs `tsx <file>.ts`), or run one directly with `npx tsx <file>.ts`
- Type-check: `npx tsc` (`noEmit` is set, so this only checks types)
- Lint: `npx eslint .`
- Format: `npx prettier --write .` (default Prettier settings; ESLint uses `eslint-config-prettier`, so formatting rules don't clash)
- There is no test suite (`npm test` is a placeholder that fails).

The SDK reads `ANTHROPIC_API_KEY` from the environment. `.env` is gitignored, but nothing loads it automatically, so export the key in your shell or use `node --env-file=.env --import tsx <file>.ts`.

## Conventions

- **Adding a lesson:** create `NN-<topic>.ts` at the root, add an npm script for it in `package.json`, and put the lesson's notes in `note/NN-<topic>.md`. Link the note back to the source file and leave a one-line `// Notes: see ./note/...` pointer in the script instead of long comment blocks.
- **Shared helpers** live in `lib/`. `lib/message-history.ts` (`createMessageHistory`) holds the `messages` array (`MessageParam[]`) for multi-turn conversations: pass `history.store()` as `messages` and use `history.add(...)` to append the assistant's reply before the next turn.
- **ESM with `module: nodenext`:** relative imports must use the `.js` extension, even when importing `.ts` files (e.g. `./lib/message-history.js`). Top-level `await` is used in the lesson scripts.
- **`verbatimModuleSyntax` is on:** use `import type` for imports that are only types (e.g. `import type Anthropic from "@anthropic-ai/sdk"`).
- **Strict settings:** TS has `strict`, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` on, and ESLint uses typescript-eslint `strictTypeChecked` + `stylisticTypeChecked`. Narrow response content blocks by `block.type` before reading fields like `.text`.
