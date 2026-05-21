# Module System

Reference notes comparing Node.js CommonJS (`require`) and ES Modules (`import/export`), including key differences and migration tips.

## Tech

- Concepts only — no runnable code

## Recommendations

- Create two versions of the same small utility (one CJS, one ESM) to see the syntax difference hands-on
- New projects should default to ESM — add `"type": "module"` in `package.json`
