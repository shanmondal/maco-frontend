import { StaticImageData } from "next/image";

export type GenieLiftType =
  | "boom"
  | "scissor"
  | "others";

export type GenieProduct = {
  id: string;
  slug: string;
  model: string;

  image: StaticImageData;

  liftType: GenieLiftType;
  subType: string;

  description: string;

  maxWorkingHeightFt: number;
  maxWorkingHeightM: number;

  platformCapacityKg: number;

  maxHorizontalReachM?: number;

  machineWidthM?: number;
  machineLengthM?: number;

  powerSource?: string;

  brand?: string;
};

export type GenieFilters = {
  workingHeight: string[];
  horizontalReach: string[];
  platformCapacity: string[];
  powerSource: string[];
  
  machineWidth: string[];
  machineLength: string[];
};