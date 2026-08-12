// src/data/principals/deublin/types.ts

import { StaticImageData } from "next/image";

export type MediaType =
  | "mql"
  | "coolant"
  | "water"
  | "steam"
  | "hot-oil"
  | "vacuum"
  | "air"
  | "hydraulic-oil"
  | "cutting-oil";

export interface MediaSpecification {
  maxPressure?: number;
  maxFlow?: number;
  maxTemperature?: number;
  maxRPM?: number;
  passages?: string;
}

export interface DeublinProduct {
  id: string;
  slug: string;

  model: string;
rotorConnection: string;
housingConnection:string;
  image: StaticImageData;



  media: Partial<Record<MediaType, MediaSpecification>>;
}

export interface FilterRange {
  min: number;
  max: number;
}
export type Filters = {
  pressure: string[];
  temperature: string[];
};