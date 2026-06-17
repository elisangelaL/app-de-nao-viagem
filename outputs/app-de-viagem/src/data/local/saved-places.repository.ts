import type { Place } from "../../domain/places/place.types";
import { db } from "./app.db";

export async function toggleSavedPlace(place: Place) {
  const current = await db.savedPlaces.get(place.id);
  if (current) {
    await db.savedPlaces.delete(place.id);
    return;
  }

  await db.savedPlaces.put({
    id: place.id,
    place,
    savedAt: Date.now(),
  });
}

