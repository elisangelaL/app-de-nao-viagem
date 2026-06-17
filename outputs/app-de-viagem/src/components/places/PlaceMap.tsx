import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import type { Place } from "../../domain/places/place.types";

type PlaceMapProps = {
  place: Place;
};

export function PlaceMap({ place }: PlaceMapProps) {
  const position: [number, number] = [place.coordinates.lat, place.coordinates.lng];

  return (
    <div className="map-card">
      <MapContainer center={position} zoom={7} scrollWheelZoom={false} className="leaflet-map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>{place.name}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

