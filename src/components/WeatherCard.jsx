import { getLocalDateTime, isNight } from "../utils/time";

export default function WeatherCard({ city, weather }) {
  const temp = Math.round(weather.main.temp);
  const feels = Math.round(weather.main.feels_like);
  const desc = weather.weather?.[0]?.description || "—";
  const humidity = weather.main.humidity;
  const wind = weather.wind?.speed; // m/s
  const pressure = weather.main.pressure; // hPa
  const clouds = weather.clouds?.all; // %

  const icon = weather.weather?.[0]?.icon;
  const iconUrl = icon
    ? `https://openweathermap.org/img/wn/${icon}@2x.png`
    : null;

  const { time, date } = getLocalDateTime(weather);
  const night = isNight(weather);

  return (
    <div className="card">
      <div className="weatherTop">
        <div>
          <h2 className="cardTitle" style={{ marginBottom: 6 }}>
            {city.name}{" "}
            {city.country ? <span className="muted">({city.country})</span> : null}
          </h2>

          <p className="muted" style={{ textTransform: "capitalize" }}>
            {desc} {night === null ? "" : night ? "🌙" : "☀️"}
          </p>

          <p className="muted" style={{ marginTop: 6 }}>
            🕒 Hora local: <strong>{time}</strong>
          </p>
          <p className="muted" style={{ marginTop: 4, textTransform: "capitalize" }}>
            📅 {date}
          </p>
        </div>

        {iconUrl && (
          <img
            src={iconUrl}
            alt="Icono clima"
            width="72"
            height="72"
            style={{ imageRendering: "auto" }}
          />
        )}
      </div>

      <div className="weatherMain">
        <div className="temp">{temp}°C</div>
        <div className="muted">Sensación térmica: {feels}°C</div>
      </div>

      <div className="stats">
        <div className="stat">
          <span className="muted">Humedad</span>
          <strong>{humidity}%</strong>
        </div>

        <div className="stat">
          <span className="muted">Viento</span>
          <strong>{wind} m/s</strong>
        </div>

        <div className="stat">
          <span className="muted">Presión</span>
          <strong>{pressure} hPa</strong>
        </div>

        <div className="stat">
          <span className="muted">Nubosidad</span>
          <strong>{clouds}%</strong>
        </div>

        <div className="stat">
          <span className="muted">Coordenadas</span>
          <strong>
            {weather.coord?.lat?.toFixed(3)}, {weather.coord?.lon?.toFixed(3)}
          </strong>
        </div>

        <div className="stat">
          <span className="muted">Fuente</span>
          <strong>OpenWeather</strong>
        </div>
      </div>
    </div>
  );
}