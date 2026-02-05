import { useCallback, useState } from "react";
import { fetchCurrentWeather } from "../api/weatherApi";

export function useWeather() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState(null);

  const loadWeather = useCallback(async (city) => {
    setSelectedCity(city);
    setStatus("loading");
    setError(null);
    setWeather(null);

    try {
      const data = await fetchCurrentWeather({ lat: city.lat, lon: city.lon });
      setWeather(data);
      setStatus("success");
    } catch (e) {
      setError(e?.message || "Error desconocido");
      setStatus("error");
    }
  }, []);

  return {
    selectedCity,
    weather,
    status,
    error,
    loadWeather,
  };
}
