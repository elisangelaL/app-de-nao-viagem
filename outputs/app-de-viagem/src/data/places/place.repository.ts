import { mapPlaceRow } from "../../domain/places/place.mapper";
import type { Place, PlaceRow } from "../../domain/places/place.types";
import { db } from "../local/app.db";
import { seedPlaces } from "../seed/places.seed";
import { hasSupabaseConfig, supabase } from "../supabase/supabase.client";

export async function listPlaces(): Promise<Place[]> {
  if (hasSupabaseConfig && supabase) {
    const { data, error } = await supabase.from("places").select("*").order("name");
    if (!error && data?.length) {
      const places = (data as PlaceRow[]).map(mapPlaceRow);
      await db.cachedPlaces.bulkPut(places.map((place) => ({ ...place, cachedAt: Date.now() })));
      return places;
    }
  }

  const cachedPlaces = await db.cachedPlaces.toArray();
  if (cachedPlaces.length) {
    return cachedPlaces.map(({ cachedAt: _cachedAt, ...place }) => place);
  }

  await db.cachedPlaces.bulkPut(seedPlaces.map((place) => ({ ...place, cachedAt: Date.now() })));
  return seedPlaces;
}

export async function getPlaceById(placeId: string): Promise<Place | undefined> {
  const places = await listPlaces();
  return places.find((place) => place.id === placeId || place.slug === placeId);
}

