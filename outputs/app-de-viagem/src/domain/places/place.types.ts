export type PlaceCategory = "ilhas" | "gelo" | "deserto" | "montanhas" | "floresta";

export type Place = {
  id: string;
  slug: string;
  name: string;
  region: string;
  country: string;
  category: PlaceCategory;
  coordinates: {
    lat: number;
    lng: number;
  };
  remotenessLevel: 1 | 2 | 3 | 4 | 5;
  accessNotes: string;
  imageUrl: string;
  description: string;
};

export type PlaceRow = {
  id: string;
  slug: string;
  name: string;
  region: string;
  country: string;
  category: PlaceCategory;
  lat: number;
  lng: number;
  remoteness_level: 1 | 2 | 3 | 4 | 5;
  access_notes: string;
  image_url: string;
  description: string;
};

