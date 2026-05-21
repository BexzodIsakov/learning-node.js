# Weather App

Web app that takes a location, geocodes it via Mapbox, and returns a weather forecast via Weatherstack.

[Live demo](https://weather-app-express-kqur.onrender.com/)

![App screenshot](./public/img/screenshot.png)

## Prerequisites

Copy `.env.example` to `.env` and fill in your API keys:

```bash
cp .env.example .env
```

- [Weatherstack](https://weatherstack.com) → `WEATHERSTACK_API_KEY`
- [Mapbox](https://mapbox.com) → `MAPBOX_ACCESS_TOKEN`

## Run locally

```bash
npm install
npm run dev
# Visit http://localhost:3000
```

## Tech

- Express, Handlebars (hbs), dotenv, request, nodemon

## Recommendations

- The `request` package is deprecated — migrate to the built-in `fetch` (Node 18+)
- Consider caching geocode results to reduce Mapbox API calls
