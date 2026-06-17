import Dexie, { type Table } from "dexie";
import type { Place } from "../../domain/places/place.types";

export type CachedPlace = Place & {
  cachedAt: number;
};

export type SavedPlace = {
  id: string;
  place: Place;
  savedAt: number;
  note?: string;
};

class AppDatabase extends Dexie {
  cachedPlaces!: Table<CachedPlace, string>;
  savedPlaces!: Table<SavedPlace, string>;

  constructor() {
    super("app-de-viagem");
    this.version(1).stores({
      cachedPlaces: "id, slug, category, country, cachedAt",
      savedPlaces: "id, savedAt",
    });
  }
}

export const db = new AppDatabase();

