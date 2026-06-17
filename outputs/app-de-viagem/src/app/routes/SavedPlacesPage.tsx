import { useLiveQuery } from "dexie-react-hooks";
import { PlaceList } from "../../components/places/PlaceList";
import { EmptyState } from "../../components/ui/EmptyState";
import { db } from "../../data/local/app.db";

export function SavedPlacesPage() {
  const savedPlaces = useLiveQuery(() => db.savedPlaces.orderBy("savedAt").reverse().toArray(), []);

  return (
    <section className="screen-page" aria-label="Lugares salvos">
      <header className="compact-header">
        <p>Meu album</p>
        <h2>Lugares que eu talvez nunca visite</h2>
      </header>

      <div className="saved-summary">
        <strong>{savedPlaces?.length ?? 0}</strong>
        <span>lugares salvos</span>
      </div>

      {savedPlaces?.length ? (
        <PlaceList places={savedPlaces.map((item) => item.place)} />
      ) : (
        <EmptyState title="Nenhum lugar salvo ainda" body="Volte para o inicio e guarde um lugar no seu album." />
      )}
    </section>
  );
}

