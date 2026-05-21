# Weather App Server

Weather forecast server with a UI, deployable to Vercel.

[Live demo](https://learning-nodejs-zeta.vercel.app/)

## Prerequisites

Set your API keys as environment variables (or create a `.env` file):

- `WEATHERSTACK_API_KEY` — from [Weatherstack](https://weatherstack.com)
- `MAPBOX_ACCESS_TOKEN` — from [Mapbox](https://mapbox.com)

## Run locally

```bash
npm install
npm run dev
# Visit http://localhost:8080
```

## Deploy

Already configured for Vercel — run `vercel` to deploy.

## Tech

- Express, Handlebars (hbs), dotenv, postman-request, nodemon

## Recommendations

- `postman-request` is a fork of the deprecated `request` — migrate to `fetch` (Node 18+)
- Add rate limiting before exposing to public traffic
