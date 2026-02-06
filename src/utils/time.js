export function getLocalDateTime(weatherData) {
  // OpenWeather trae:
  // dt (segundos UTC) y timezone (desfase en segundos)
  if (!weatherData?.dt || typeof weatherData?.timezone !== "number") {
    return { time: "--:--:--", date: "--/--/----" };
  }

  const localTimestampMs = (weatherData.dt + weatherData.timezone) * 1000;
  const d = new Date(localTimestampMs);

  const time = d.toLocaleTimeString("es-EC", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const date = d.toLocaleDateString("es-EC", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "2-digit",
  });

  return { time, date };
}

export function isNight(weatherData) {
  // Comparar dt (local) vs sunrise/sunset (UTC) ajustados con timezone
  const tz = weatherData?.timezone;
  const dt = weatherData?.dt;
  const sunrise = weatherData?.sys?.sunrise;
  const sunset = weatherData?.sys?.sunset;

  if (
    typeof tz !== "number" ||
    !dt ||
    !sunrise ||
    !sunset
  ) return null;

  const localDt = dt + tz;
  const localSunrise = sunrise + tz;
  const localSunset = sunset + tz;

  return localDt < localSunrise || localDt > localSunset;
}