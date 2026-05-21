# Notes App

CLI tool for creating and managing notes, stored as JSON on disk.

## Run

```bash
npm install
node index.js add --title="Lunch" --body="Have lunch at 1.30"
node index.js list
node index.js read --title="Lunch"
node index.js remove --title="Lunch"
```

## Tech

- yargs (CLI argument parsing), chalk (colored output)

## Recommendations

- Replace the JSON file store with SQLite for a more realistic data layer
- Add a `--search` flag to filter notes by keyword
