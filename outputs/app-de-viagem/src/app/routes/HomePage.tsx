import { useMemo } from "react";
import { Link } from "react-router-dom";
import { PlaceHero } from "../../components/places/PlaceHero";
import { PlaceList } from "../../components/places/PlaceList";
import { SearchInput } from "../../components/ui/SearchInput";
import { usePlaces } from "../../domain/places/place.service";
import { useAppStore } from "../../state/app.store";
import { normalizeText } from "../../utils/text";

const categories = ["todos", "ilhas", "gelo", "deserto", "montanhas"];

export function HomePage() {
  const { data: places = [], isLoading } = usePlaces();
  const { category, query, setCategory, setQuery } = useAppStore();

  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      const categoryMatch = category === "todos" || place.category === category;
      const searchable = normalizeText(
        `${place.name} ${place.region} ${place.country} ${place.category} ${place.description}`,
      );
      return categoryMatch && searchable.includes(normalizeText(query));
    });
  }, [category, places, query]);

  const heroPlace = filteredPlaces[0] ?? places[0];

  return (
    <section className="screen-page" aria-label="Inicio">
      <header className="app-header">
        <div>
          <p>Boa tarde</p>
          <h2>Para onde sua imaginacao vai hoje?</h2>
        </div>
        <Link className="avatar-button" to="/saved" aria-label="Abrir salvos">
          EL
        </Link>
      </header>

      <SearchInput value={query} onChange={setQuery} />

      <div className="chip-row" aria-label="Categorias">
        {categories.map((item) => (
          <button
            className={`chip ${category === item ? "is-active" : ""}`}
            type="button"
            key={item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {isLoading ? <div className="empty-state">Carregando lugares...</div> : null}
      {heroPlace ? <PlaceHero place={heroPlace} /> : null}

      <div className="section-title">
        <h3>Album remoto</h3>
        <Link to="/saved">Ver salvos</Link>
      </div>

      <PlaceList places={filteredPlaces} />
    </section>
  );
}

