import { MapContainer, Marker, TileLayer, Popup } from "react-leaflet";

export default function WeatherMap({ place }) {
  const position = [place.latitude, place.longitude];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-3 text-2xl font-semibold">Mapa</h2>

      <MapContainer
        center={position}
        zoom={10}
        className="h-56 rounded-xl"
        key={`${place.latitude}-${place.longitude}`}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>
          <Popup>
            {place.name}
            {place.country ? `, ${place.country}` : ""}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}