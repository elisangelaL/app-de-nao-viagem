import { useQuery } from "@tanstack/react-query";
import { getPlaceById, listPlaces } from "../../data/places/place.repository";

export function usePlaces() {
  return useQuery({
    queryKey: ["places"],
    queryFn: listPlaces,
  });
}

export function usePlace(placeId: string) {
  return useQuery({
    queryKey: ["places", placeId],
    queryFn: () => getPlaceById(placeId),
    enabled: Boolean(placeId),
  });
}

