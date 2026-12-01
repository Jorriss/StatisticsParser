# Statistics Parser — Functionality

Statistics Parser is a browser-based tool that turns raw SQL Server diagnostic output into readable, sortable tables. Paste in your output, click Parse, and get organized results instantly — no data ever leaves your browser.

## What It Parses

The tool accepts output from two SQL Server diagnostic commands:

- **SET STATISTICS IO** — reports how many reads SQL Server performed against each table during a query
- **SET STATISTICS TIME** — reports how long SQL Server spent compiling and executing a query

You can paste output from one or both commands, and from multiple queries at once.

## Input

Paste raw SQL Server statistics output directly into the text area. The tool also supports loading statistics via a URL parameter (`?data=...`), which allows sharing a pre-populated view with others.

A built-in **Show Example** option populates the text area with sample output so you can explore what the results look like before using your own data.

## IO Statistics Output

For each block of `STATISTICS IO` output, the tool produces a sortable table with one row per table. Columns shown depend on what SQL Server reported, and may include:

| Column | What It Means |
|--------|---------------|
| Row Num | Order the table appeared in the output |
| Table | Table name |
| Scan Count | Number of times the table was scanned |
| Logical Reads | Pages read from the buffer cache |
| Physical Reads | Pages read from disk |
| Read-Ahead Reads | Pages pre-fetched from disk |
| Page Server Reads | Pages read from Azure SQL page server |
| Page Server Read-Ahead Reads | Pre-fetched pages from Azure SQL page server |
| LOB Logical Reads | Large object pages read from cache |
| LOB Physical Reads | Large object pages read from disk |
| LOB Read-Ahead Reads | Large object pages pre-fetched |
| LOB Page Server Reads | LOB pages from Azure SQL page server |
| LOB Page Server Read-Ahead Reads | LOB pre-fetched pages from Azure SQL page server |
| Segment Reads | Columnstore segments read |
| Segment Skipped | Columnstore segments skipped (eliminated) |
| % Logical Reads of Total Reads | Each table's share of total logical reads for that statement |

Each table also shows a **totals row** at the bottom summing all numeric columns.

## Time Statistics Output

For each block of `STATISTICS TIME` output, the tool shows a small table with:

- **CPU time** — processor time used (formatted as hh:mm:ss.ms)
- **Elapsed time** — wall-clock time (formatted as hh:mm:ss.ms)

Separate rows are shown for **parse/compile time** and **execution time**. If SQL Server emits a summary time row that matches the sum of the others, the tool detects it and marks it as a summary so it is not double-counted.

## Totals Section

At the bottom of all results, a **Totals** section provides cross-statement aggregates:

- **Grand IO total** — one row per unique table name, aggregated across all statements in the pasted output, with logical-read percentages recalculated against the overall total
- **Time total** — compile time and execution time summed across all statements, with a grand total row

## Other Output Elements

Alongside the tables, the tool also surfaces:

- **Rows affected** — displayed inline wherever it appears in the output
- **Error messages** — SQL Server `Msg` errors are shown highlighted
- **Completion time** — statement completion timestamps, formatted in a locale-aware way

## Display Options

A settings menu (gear icon) provides two toggles that persist across sessions:

- **Tables have scrollbars** — constrains tall IO tables to a fixed height with a scrollbar, useful when a statement touches many tables
- **Show Example Statistics IO Output** — loads sample data into the text area

## Language Support

The tool can parse SQL Server output in three languages, matching the locale of the SQL Server instance:

- English (default)
- Spanish
- Italian

Language can be switched via the dropdown in the navigation bar, or by passing `?lang=es` (or `it`) in the URL.

## Copy Result

After parsing, a **Copy Result** button appears above the output. Clicking it copies the entire formatted result to the clipboard.

## Clear

The **Clear** button toggles between two behaviors: when results are showing, it clears the results; when the text area is showing, it clears the input text.

## Privacy

All parsing happens entirely in the browser. No input data is sent to any server.
