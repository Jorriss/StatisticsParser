# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Project Does

StatisticsParser is a browser-based tool that parses SQL Server `SET STATISTICS IO` and `SET STATISTICS TIME` output. Users paste raw diagnostic text, click Parse, and see sortable tables with per-table metrics and computed totals. All processing is client-side.

## Commands

```bash
npm run dev       # Start Vite dev server at http://localhost:3000
npm run build     # Production build to dist/
npm run preview   # Preview the production build
npm run test      # Run Vitest in watch mode
npm run coverage  # Run Vitest with coverage
```

To run a single test file:
```bash
npx vitest run src/assets/js/modules/__tests__/parser.test.js
```

## Architecture

**Entry point:** [src/main.js](src/main.js) imports Bootstrap and DataTables, then calls `initalizeDocument()` from [src/initialize.js](src/initialize.js), which wires up all event listeners and language initialization.

**Core data flow:**
1. User input → `parseData(text, lang)` in [src/assets/js/modules/parser.js](src/assets/js/modules/parser.js)
2. Parsed result → `displayParsedData()` in [src/assets/js/modules/displaystats.js](src/assets/js/modules/displaystats.js)
3. DataTables renders the sortable result tables in `#result`

**Key modules:**

| Module | Role |
|--------|------|
| [parser.js](src/assets/js/modules/parser.js) | Line-by-line regex/pattern state machine; builds `StatsIOInfo`, `StatsTimeInfo`, etc. objects; computes totals and logical-read percentages |
| [displaystats.js](src/assets/js/modules/displaystats.js) | Renders parsed data into DataTables; handles locale-aware number formatting (Intl) and Luxon time formatting |
| [language.js](src/assets/js/modules/language.js) | Fetches language JSON files from `src/public/data/`; updates URL param on switch; language keywords feed directly into parser matching |
| [ui.js](src/assets/js/modules/ui.js) | Button handlers, theme toggle, clipboard copy |
| [storage.js](src/assets/js/modules/storage.js) | localStorage getter/setter for user preferences (scrollbar, example display) |

**Language files** live in [src/public/data/](src/public/data/) (`languagetext-en.json`, `-es.json`, `-it.json`). They contain both UI strings and the parsing keywords (e.g., `lang.table`) used to match SQL Server output in different locales. Always update all three language files when adding new text.

**URL parameters:** `?lang=es` switches language; `?data=<encoded>` pre-populates the textarea.

## Build Configuration Notes

[vite.config.js](vite.config.js) sets `root` to `src/` and outputs to `../dist/`. It injects Google Analytics from `.env.json` (not committed) and replaces `__APP_VERSION__` with the version from `package.json`. Bootstrap, DataTables, Luxon, and Clipboard.js are listed under `optimizeDeps`.

Tests run under JSDOM (configured in [vitest.config.js](vitest.config.js)) with a 10-second timeout.
