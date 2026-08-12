import { MediaType } from "./types";

export interface Media {
  id: MediaType;
  label: string;
  slug: string;
}

export const mediaList: Media[] = [
  {
    id: "mql",
    label: "MQL",
    slug: "mql",
  },
  {
    id: "coolant",
    label: "Coolant",
    slug: "coolant",
  },
  {
    id: "water",
    label: "Water",
    slug: "water",
  },
  {
    id: "steam",
    label: "Steam",
    slug: "steam",
  },
  {
    id: "hot-oil",
    label: "Hot Oil",
    slug: "hot-oil",
  },
  {
    id: "vacuum",
    label: "Vacuum",
    slug: "vacuum",
  },
  {
    id: "air",
    label: "Air",
    slug: "air",
  },
  {
    id: "hydraulic-oil",
    label: "Hydraulic Oil",
    slug: "hydraulic-oil",
  },
  {
    id: "cutting-oil",
    label: "Cutting Oil",
    slug: "cutting-oil",
  },
];