import { useLiveQuery } from "dexie-react-hooks";
import type { Place } from "../../domain/places/place.types";
import { db } from "../../data/local/app.db";
import { toggleSavedPlace } from "../../data/local/saved-places.repository";
import { PlaceMap } from "./PlaceMap";

type PlaceDetailProps = {
  place: Place;
};

export function PlaceDetail({ place }: PlaceDetailProps) {
  const saved = useLiveQuery(() => db.savedPlaces.get(place.id), [place.id]);

  return (
    <article className="detail-view">
      <img className="detail-hero" src={place.imageUrl} alt={place.name} />
      <div className="detail-title">
        <div>
          <p className="eyebrow">{place.region}</p>
          <h2>{place.name}</h2>
        </div>
        <button
          className={`save-button ${saved ? "is-saved" : ""}`}
          type="button"
          onClick={() => toggleSavedPlace(place)}
        >
          {saved ? "Salvo" : "Salvar"}
        </button>
      </div>
      <p className="detail-description">{place.description}</p>
      <div className="info-grid">
        <div>
          <span>Remoto</span>
          <strong>Nivel {place.remotenessLevel}</strong>
        </div>
        <div>
          <span>Acesso</span>
          <strong>{place.accessNotes}</strong>
        </div>
        <div>
          <span>Coord.</span>
          <strong>
            {place.coordinates.lat.toFixed(2)}, {place.coordinates.lng.toFixed(2)}
          </strong>
        </div>
      </div>
      <PlaceMap place={place} />
    </article>
  );
}

