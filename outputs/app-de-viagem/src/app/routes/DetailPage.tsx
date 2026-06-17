import { Link, useParams } from "react-router-dom";
import { PlaceDetail } from "../../components/places/PlaceDetail";
import { EmptyState } from "../../components/ui/EmptyState";
import { usePlace } from "../../domain/places/place.service";

export function DetailPage() {
  const { placeId = "" } = useParams();
  const { data: place, isLoading } = usePlace(placeId);

  return (
    <section className="screen-page" aria-label="Detalhe do lugar">
      <Link className="back-button" to="/">
        Voltar
      </Link>
      {isLoading ? <EmptyState title="Carregando lugar" /> : null}
      {!isLoading && !place ? <EmptyState title="Lugar nao encontrado" /> : null}
      {place ? <PlaceDetail place={place} /> : null}
    </section>
  );
}

