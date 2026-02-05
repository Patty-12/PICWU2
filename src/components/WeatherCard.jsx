export default function WeatherCard({ city, weather }) {
  const temp = Math.round(weather.main.temp);
  const feels = Math.round(weather.main.feels_like);
  const desc = weather.weather?.[0]?.description || "—";
  const humidity = weather.main.humidity;
  const wind = weather.wind?.speed;

  const icon = weather.weather?.[0]?.icon;
  const iconUrl = icon
    ? `https://openweathermap.org/img/wn/${icon}@2x.png`
    : null;

  return (
    <div className="card">
      <div className="weatherTop">
        <div>
          <h2 className="cardTitle">
            {city.name} <span className="muted">({city.country})</span>
          </h2>
          <p className="muted" style={{ textTransform: "capitalize" }}>
            {desc}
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
        <div className="muted">Sensación: {feels}°C</div>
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
          <span className="muted">Fuente</span>
          <strong>OpenWeather</strong>
        </div>
      </div>
    </div>
  );
}
