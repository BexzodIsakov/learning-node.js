# Event Loop

Runnable scripts that demonstrate each phase of the Node.js event loop.

## Run

```bash
node timersQueue.js      # setTimeout / setInterval
node IOQueue.js          # I/O callbacks
node microtaskQueue.js   # process.nextTick and Promise callbacks
node checkQueue.js       # setImmediate
node closeQueue.js       # close event callbacks
node IOPolling.js        # I/O polling behaviour
```

## Tech

- Node.js built-in APIs only

## Recommendations

- Before running each file, try to predict the console output order — it's a useful self-test on event loop knowledge
- See `event-driven-architecture` for the theory behind these demos
