import type { Place } from "../../domain/places/place.types";

export const seedPlaces: Place[] = [
  {
    id: "aitutaki",
    slug: "aitutaki-lagoon",
    name: "Aitutaki Lagoon",
    region: "Ilhas Cook",
    country: "Cook Islands",
    category: "ilhas",
    coordinates: { lat: -18.865, lng: -159.785 },
    remotenessLevel: 5,
    accessNotes: "Voos raros + barco",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=82",
    description:
      "Uma lagoa turquesa cercada por pequenas ilhas no Pacifico Sul. A foto encanta primeiro; o mapa mostra a distancia depois.",
  },
  {
    id: "svalbard",
    slug: "svalbard",
    name: "Svalbard",
    region: "Artico",
    country: "Noruega",
    category: "gelo",
    coordinates: { lat: 78.2232, lng: 15.6267 },
    remotenessLevel: 5,
    accessNotes: "Aviao + clima severo",
    imageUrl:
      "https://images.unsplash.com/photo-1517783999520-f068d7431a60?auto=format&fit=crop&w=1200&q=82",
    description:
      "Um arquipelago artico onde gelo, silencio e escala fazem o mundo parecer quase vazio.",
  },
  {
    id: "raja-ampat",
    slug: "raja-ampat",
    name: "Raja Ampat",
    region: "Papua Ocidental",
    country: "Indonesia",
    category: "ilhas",
    coordinates: { lat: -0.2333, lng: 130.5167 },
    remotenessLevel: 5,
    accessNotes: "Multiplos voos + barco",
    imageUrl:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=82",
    description:
      "Ilhotas verdes no azul, recifes vivos e uma geografia que so faz sentido quando voce abre o mapa.",
  },
  {
    id: "uyuni",
    slug: "salar-de-uyuni",
    name: "Salar de Uyuni",
    region: "Potosi",
    country: "Bolivia",
    category: "deserto",
    coordinates: { lat: -20.1338, lng: -67.4891 },
    remotenessLevel: 4,
    accessNotes: "Estrada longa",
    imageUrl:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=82",
    description:
      "Um espelho mineral enorme onde o horizonte parece sumir. Um lugar perfeito para salvar como paisagem impossivel.",
  },
  {
    id: "patagonia",
    slug: "torres-del-paine",
    name: "Torres del Paine",
    region: "Patagonia",
    country: "Chile",
    category: "montanhas",
    coordinates: { lat: -50.9423, lng: -73.4068 },
    remotenessLevel: 4,
    accessNotes: "Estrada + trilha",
    imageUrl:
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=1200&q=82",
    description: "Montanhas afiadas, lagos frios e vento constante no sul do continente.",
  },
  {
    id: "namib",
    slug: "sossusvlei",
    name: "Sossusvlei",
    region: "Deserto da Namibia",
    country: "Namibia",
    category: "deserto",
    coordinates: { lat: -24.7274, lng: 15.3424 },
    remotenessLevel: 5,
    accessNotes: "Estrada desertica",
    imageUrl:
      "https://images.unsplash.com/photo-1488197047962-b48492212cda?auto=format&fit=crop&w=1200&q=82",
    description:
      "Dunas imensas e arvores secas numa paisagem que parece feita de calor, vazio e tempo.",
  },
];

