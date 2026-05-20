> **Archived** — This is an old learning repository. I no longer push to it or maintain it.

# Node.js Learning Repository

A collection of projects and concept notes from my journey learning Node.js backend development.

## Concepts Covered

- **Module system** — CommonJS `require`/`module.exports` patterns
- **Event loop** — call stack, libuv, microtask queue, timers, I/O, check, and close queues
- **Event-driven architecture** — Node.js `EventEmitter` patterns
- **Authentication** — JWT-based auth middleware
- **Sockets** — real-time communication with Socket.io
- **Debugging** — debugging Node.js in Chrome DevTools

## Projects

| Project | Description |
|---|---|
| `notes-app` | CLI app to add, remove, list, and read notes stored in a JSON file. Uses [Yargs](https://www.npmjs.com/package/yargs) for command parsing. |
| `weather-app` | CLI app that takes a location and returns current weather using the Weatherstack API and Mapbox geocoding. |
| `weather-app-server` | Express + Handlebars web app that serves a weather lookup page. [Live demo](https://learning-nodejs-zeta.vercel.app/) |
| `task-manager(mongodb)` | Basic task manager using the raw MongoDB Node.js driver. |
| `task-manager(mongoose)` | REST API for managing users and tasks. Uses Mongoose, JWT authentication, and Express routers. |
| `first-http-server` | Minimal HTTP server built with Node's built-in `http` module. |
| `raw-http` | Low-level HTTP request/response handling without any framework. |
| `debugging-nodejs-in-chrome` | Example app demonstrating how to attach Chrome DevTools to a Node.js process. |

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** MongoDB, Mongoose
- **Templating:** Handlebars (hbs)
- **Auth:** JWT
- **Real-time:** Socket.io
- **CLI:** Yargs
- **External APIs:** Weatherstack, Mapbox
