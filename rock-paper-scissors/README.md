# Rock Paper Scissors

Command-line rock-paper-scissors with HMAC-based move verification to prove the computer didn't cheat.

## Run

```bash
npm install
node src/index.js rock paper scissors
```

Pass any number of valid moves as arguments.

## Tech

- ascii-table (win/loss matrix display), secure-random

## Recommendations

- Extend to Rock Paper Scissors Lizard Spock — a good exercise in scaling the rules table
- Add a score tracker across multiple rounds
