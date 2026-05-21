const request = require("request");

function forecast(lat, long, callback) {
  const url = `http://api.weatherstack.com/current?access_key=${process.env.WEATHERSTACK_API_KEY}&query=${lat},${long})}`;
  request({ url, json: true }, (error, response, body) => {
    if (error) {
      callback("Unable to connect to weather service!");
    } else if (body.error) {
      callback("Not found!");
    } else {
      callback(
        null,
        `${body.current.weather_descriptions[0]}. It's currently ${body.current.temperature} degrees out. There's a ${body.current.precip}% chance of rain.`
      );
    }
  });
}

function geocode(location, callback) {
  const access_token = process.env.MAPBOX_ACCESS_TOKEN;
  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${location}.json?access_token=${access_token}`;
  request({ url, json: true }, (error, response, body) => {
    if (error) {
      callback("Unable to connect to geocoding service!");
    } else if (body.features.length === 0) {
      callback("Not found! Try another search.");
    } else {
      callback(null, {
        latitude: body.features[0].center[1],
        longitude: body.features[0].center[0],
        location: body.features[0].place_name,
      });
    }
  });
}

module.exports = { forecast, geocode };
