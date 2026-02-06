import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix iconos Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ClickHandler({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect({
        name: "Ubicación seleccionada",
        country: "",
        lat: e.latlng.lat,
        lon: e.latlng.lng,
      });
    },
  });
  return null;
}

export default function MapView({ cities, onSelect }) {
  return (
    <div className="card">
      <h2 className="cardTitle">Mapa interactivo 🌍</h2>

      <MapContainer
        center={[20, -10]}
        zoom={2}
        style={{ height: "360px", borderRadius: "12px" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/%7Bz%7D/%7Bx%7D/%7By%7D.png"
        />

        {cities.map((c) => (
          <Marker
            key={c.name}
            position={[c.lat, c.lon]}
            eventHandlers={{
              click: () => onSelect(c),
            }}
          >
            <Popup>
              <strong>{c.name}</strong><br />
              Click para ver clima
            </Popup>
          </Marker>
        ))}

        <ClickHandler onSelect={onSelect} />
      </MapContainer>

      <p className="muted" style={{ marginTop: 8 }}>
        • Click en un marcador para ver el clima
        • Click en cualquier punto del mapa para consultar una ubicación personalizada
      </p>
    </div>
  );
}