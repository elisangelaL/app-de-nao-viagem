import { Link } from "react-router-dom";
import type { Place } from "../../domain/places/place.types";

type PlaceHeroProps = {
  place: Place;
};

export function PlaceHero({ place }: PlaceHeroProps) {
  return (
    <article className="hero-card">
      <img src={place.imageUrl} alt={place.name} />
      <div className="hero-card-content">
        <h3>{place.name}</h3>
        <p>
          {place.region} · remoto nivel {place.remotenessLevel}
        </p>
        <Link to={`/places/${place.id}`}>Ver no mapa</Link>
      </div>
    </article>
  );
}

