# Task Manager (MongoDB Driver)

Demonstrates raw MongoDB CRUD operations using the native driver — no ORM, no HTTP server.

## Prerequisites

MongoDB running locally on port 27017.

## Run

```bash
npm install
node mongodb.js
```

Uncomment the operation you want to test (insert, find, update, delete) and run the file.

## Tech

- mongodb (native driver)

## Recommendations

- Compare with `task-manager(mongoose)` to see how Mongoose simplifies queries and validation
- Add a simple Express layer on top as a next step toward building a real API
