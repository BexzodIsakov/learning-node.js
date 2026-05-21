# Task Manager (Mongoose)

REST API for managing users and tasks with JWT authentication and bcrypt password hashing.

## Prerequisites

MongoDB running locally on port 27017.

## Run locally

```bash
npm install
npm run dev
# API available at http://localhost:3000
```

## Endpoints

| Method | Path | Auth required | Description |
|--------|------|:---:|-------------|
| POST | `/users` | | Register |
| POST | `/users/login` | | Login — returns JWT |
| GET | `/users/me` | ✓ | Get profile |
| GET | `/tasks` | ✓ | List tasks |
| POST | `/tasks` | ✓ | Create task |
| PATCH | `/tasks/:id` | ✓ | Update task |
| DELETE | `/tasks/:id` | ✓ | Delete task |

Pass the JWT as `Authorization: Bearer <token>`.

## Tech

- Express, Mongoose, bcryptjs, jsonwebtoken, validator, nodemon

## Recommendations

- **Fix typo in `package.json`**: `"start": "npm src/index.js"` → `"start": "node src/index.js"`
- Add pagination to `GET /tasks` — it will return everything as the list grows
- Compare with `task-manager(mongodb)` to see what Mongoose abstracts away
