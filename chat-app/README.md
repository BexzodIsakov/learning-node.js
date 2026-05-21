# Chat App

Real-time multi-room chat with profanity filtering.

[Live demo](https://chat-app-devs.onrender.com)

![Joining the chat](screenshots/screenshot-1.png)
![Chat](screenshots/screenshot-2.png)

## Run locally

```bash
npm install
npm run dev
# Visit http://localhost:3000
```

## Tech

- Express, Socket.io, bad-words, nodemon

## Recommendations

- Messages are lost on restart — add MongoDB to persist chat history
- Add authentication so users are identified before entering a room
