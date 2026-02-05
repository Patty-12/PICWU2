import { useMemo, useState } from "react";

export default function CityList({ cities, selectedCity, onSelect }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return cities;
    return cities.filter((c) =>
      `${c.name} ${c.country}`.toLowerCase().includes(term)
    );
  }, [q, cities]);

  return (
    <div className="card">
      <div className="cardHeader">
        <h2 className="cardTitle">Sedes Mundial 2026</h2>
        <p className="muted">Selecciona una ciudad para ver el clima actual.</p>
      </div>

      <input
        className="input"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar ciudad…"
      />

      <div className="cityGrid">
        {filtered.map((city) => {
          const active = selectedCity?.name === city.name;
          return (
            <button
              key={city.name}
              className={`cityBtn ${active ? "active" : ""}`}
              onClick={() => onSelect(city)}
              title={`${city.name} (${city.country})`}
            >
              <span className="cityName">{city.name}</span>
              <span className="cityCountry">{city.country}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
