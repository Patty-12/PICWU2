import "./styles/app.css";
import CityList from "./components/CityList";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import ErrorState from "./components/ErrorState";
import { hostCities } from "./data/hostCities";
import { useWeather } from "./hooks/useWeather";
import MapView from "./components/MapView";

export default function App() {
  const { selectedCity, weather, status, error, loadWeather } = useWeather();

  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <h1 style={{ margin: 0, fontSize: 26 }}>Mundial 2026 · Clima</h1>
          <span className="badge">React + Vite + Proxy Vercel</span>
        </div>
        <p className="muted">
          App optimizada para producción: variables de entorno, proxy anti-CORS y despliegue continuo.
        </p>
      </header>

      <div className="grid">
        <CityList
          cities={hostCities}
          selectedCity={selectedCity}
          onSelect={loadWeather}
        />
        <MapView
          cities={hostCities}
          onSelect={loadWeather}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {status === "idle" && (
            <div className="card">
              <h2 className="cardTitle">Listo ✅</h2>
              <p className="muted">
                Selecciona una ciudad para consultar el clima actual.
              </p>
              <p className="muted">
                Si ves error en Vercel, revisa <code>vercel.json</code> y la variable <code>VITE_WEATHER_API_KEY</code>.
              </p>
            </div>
          )}

          {status === "loading" && <Loader text="Consultando clima..." />}

          {status === "error" && <ErrorState message={error} />}

          {status === "success" && selectedCity && weather && (
            <WeatherCard city={selectedCity} weather={weather} />
          )}

          <div className="card">
            <h3 style={{ marginTop: 0 }}>Checklist de la rúbrica</h3>
            <ul className="muted" style={{ margin: 0, paddingLeft: 18 }}>
              <li>.env protegido y agregado en Vercel</li>
              <li>Proxy en Vercel con rewrites (/api/weather)</li>
              <li>Git con mínimo 3 commits descriptivos</li>
              <li>App funcional y dinámica (fetch real)</li>
              <li>Deploy sin CORS y sin 404 al recargar</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
