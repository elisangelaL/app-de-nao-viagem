import { Link } from "react-router-dom";
import type { Place } from "../../domain/places/place.types";
import { EmptyState } from "../ui/EmptyState";

type PlaceListProps = {
  places: Place[];
};

export function PlaceList({ places }: PlaceListProps) {
  if (!places.length) {
    return <EmptyState title="Nenhum lugar encontrado" body="Tente outra categoria ou busca." />;
  }

  return (
    <div className="place-list">
      {places.map((place) => (
        <Link className="place-row" to={`/places/${place.id}`} key={place.id}>
          <img src={place.imageUrl} alt={place.name} loading="lazy" />
          <span>
            <h4>{place.name}</h4>
            <p>
              {place.country} · {place.category}
            </p>
          </span>
          <span className="row-action">+</span>
        </Link>
      ))}
    </div>
  );
}

