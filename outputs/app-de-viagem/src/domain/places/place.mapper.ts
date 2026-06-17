import type { Place, PlaceRow } from "./place.types";

export function mapPlaceRow(row: PlaceRow): Place {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    region: row.region,
    country: row.country,
    category: row.category,
    coordinates: {
      lat: row.lat,
      lng: row.lng,
    },
    remotenessLevel: row.remoteness_level,
    accessNotes: row.access_notes,
    imageUrl: row.image_url,
    description: row.description,
  };
}

