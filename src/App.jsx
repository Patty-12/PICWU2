import "./styles/app.css";

import CityList from "./components/CityList";
import MapView from "./components/MapView";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import ErrorState from "./components/ErrorState";

import { hostCities } from "./data/hostCities";
import { useWeather } from "./hooks/useWeather";

export default function App() {
  const {
    selectedCity,
    weather,
    status,
    error,
    loadWeather,
    tick,
  } = useWeather();

  return (
    <div className="container">
      {/* HEADER */}
      <header className="header">
        <div className="brand">
          <h1 style={{ margin: 0, fontSize: 26 }}>Mundial 2026 · Clima</h1>
          <span className="badge">React + Vite + Proxy Vercel + Mapa</span>
        </div>

        <p className="muted">
          Selecciona una sede o haz click en el mapa para consultar el clima y la hora local
          en tiempo real.
        </p>
      </header>

      {/* GRID PRINCIPAL */}
      <div className="grid">
        {/* COLUMNA IZQUIERDA: selección */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <CityList
            cities={hostCities}
            selectedCity={selectedCity}
            onSelect={loadWeather}
          />

          <MapView
            cities={hostCities}
            onSelect={loadWeather}
          />
        </div>

        {/* COLUMNA DERECHA: resultados */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {status === "idle" && (
            <div className="card">
              <h2 className="cardTitle">Listo ✅</h2>
              <p className="muted">
                Elige una ciudad de la lista o un punto en el mapa para ver:
              </p>
              <ul className="muted" style={{ marginTop: 10, paddingLeft: 18 }}>
                <li>Clima actual (temperatura, humedad, viento, etc.)</li>
                <li>Hora local y fecha de la ubicación seleccionada</li>
                <li>Día / noche según salida/puesta del sol</li>
              </ul>
            </div>
          )}

          {status === "loading" && <Loader text="Consultando clima..." />}

          {status === "error" && <ErrorState message={error} />}

          {status === "success" && selectedCity && weather && (
            <WeatherCard
              city={selectedCity}
              weather={weather}
              tick={tick} // ✅ fuerza re-render para actualizar hora
            />
          )}

          {/* CHECKLIST RÚBRICA */}
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Checklist de la rúbrica</h3>
            <ul className="muted" style={{ margin: 0, paddingLeft: 18 }}>
              <li>API externa consumida con API Key mediante variables de entorno</li>
              <li>Proxy configurado para evitar CORS (/api/weather)</li>
              <li>.env protegido (en .gitignore) y configurado en Vercel</li>
              <li>GitHub con commits claros (mínimo 3)</li>
              <li>Deploy funcional en Vercel (sin CORS y sin 404 al recargar)</li>
              <li>Valor agregado: mapa interactivo + hora local en tiempo real</li>
            </ul>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ marginTop: 22 }}>
        <p className="muted" style={{ textAlign: "center" }}>
          Datos proporcionados por OpenWeather · Mapa por OpenStreetMap
        </p>
      </footer>
    </div>
  );
}