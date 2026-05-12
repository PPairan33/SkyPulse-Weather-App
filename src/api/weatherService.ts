import type { WeatherData } from "../types/weather";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export const getWeatherData = async (
  cityName: string,
): Promise<WeatherData> => {
  // 1. Geocoding
  const geoRes = await fetch(
    `${GEO_URL}?name=${cityName}&count=1&language=de&format=json`,
  );
  const geoData = await geoRes.json();


  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("Stadt nicht gefunden");
  }

  const { latitude, longitude, name } = geoData.results[0];

  // 2. Wetter-Daten
  const weatherRes = await fetch(
    `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`,
  );
  const wData = await weatherRes.json();

  // 3. Mapping
  return {
    city: name,
    current: {
      temp: Math.round(wData.current.temperature_2m),
      windSpeed: wData.current.wind_speed_10m,
      humidity: wData.current.relative_humidity_2m,
      weatherCode: wData.current.weather_code,
    },
    daily: {
      time: wData.daily.time,
      maxTemp: wData.daily.temperature_2m_max,
      minTemp: wData.daily.temperature_2m_min,
    },
  };
};
