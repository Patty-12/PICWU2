const BASE_PATH = "/api/weather";

function getApiKey() {
  const key = import.meta.env.VITE_WEATHER_API_KEY;
  if (!key) throw new Error("Falta VITE_WEATHER_API_KEY en el archivo .env");
  return key;
}

export async function fetchCurrentWeather({ lat, lon }) {
    console.log("API KEY:", import.meta.env.VITE_WEATHER_API_KEY);
  console.log("Llamando a /api/weather con lat/lon:", lat, lon);

  
  const apiKey = getApiKey();

  const url = new URL(BASE_PATH, window.location.origin);
  url.searchParams.set("lat", lat);
  url.searchParams.set("lon", lon);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "es");
  url.searchParams.set("appid", apiKey);

  const res = await fetch(url.toString());

  // OpenWeather a veces responde JSON incluso en error
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      data?.message
        ? `OpenWeather: ${data.message}`
        : `Error HTTP ${res.status}`;
    throw new Error(message);
  }

  return data;
}
