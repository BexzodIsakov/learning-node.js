# Debugging Node.js in Chrome

Demonstrates using Chrome DevTools to set breakpoints and inspect a running Node.js process.

## Run

```bash
node --inspect app.js

# Pause on first line of code:
node --inspect-brk app.js
```

Then open `chrome://inspect` in Chrome → click **inspect** under Remote Target.

## Tech

- Node.js `--inspect` flag, Chrome DevTools

## Recommendations

- VS Code's built-in debugger is a faster alternative — no browser needed, just add a `.vscode/launch.json`
