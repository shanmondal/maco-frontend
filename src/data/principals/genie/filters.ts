export type GenieFilterOption = {
  id: string;
  label: string;
  min?: number;
  max?: number;
};

export type GenieFilterDefinition = {
  id:
    | "workingHeight"
    | "horizontalReach"
    | "platformCapacity"
    | "powerSource"
    | "machineWidth"
    | "machineLength";
  label: string;
  type: "range" | "select";
  options: GenieFilterOption[];
};

export const genieFilters: GenieFilterDefinition[] = [
  {
    id: "workingHeight",
    label: "Max Working Height",
    type: "range",
    options: [
      { id: "0-25", label: "0 ft - 25 ft", min: 0, max: 25 },
      { id: "26-50", label: "26 ft - 50 ft", min: 26, max: 50 },
      { id: "51-100", label: "51 ft - 100 ft", min: 51, max: 100 },
      { id: "101-125", label: "101 ft - 125 ft", min: 101, max: 125 },
      { id: "126-150", label: "126 ft - 150 ft", min: 126, max: 150 },
      { id: "151-200", label: "151 ft - 200 ft", min: 151, max: 200 },
    ],
  },

  {
    id: "horizontalReach",
    label: "Max Horizontal Reach",
    type: "range",
    options: [
      { id: "0-25", label: "0 ft - 25 ft", min: 0, max: 25 },
      { id: "26-50", label: "26 ft - 50 ft", min: 26, max: 50 },
      { id: "51-75", label: "51 ft - 75 ft", min: 51, max: 75 },
      { id: "76-100", label: "76 ft - 100 ft", min: 76, max: 100 },
    ],
  },

  {
    id: "platformCapacity",
    label: "Platform Capacity",
    type: "range",
    options: [
      { id: "0-400", label: "0 kg - 400 kg", min: 0, max: 400 },
      { id: "401-800", label: "401 kg - 800 kg", min: 401, max: 800 },
      { id: "801-1200", label: "801 kg - 1200 kg", min: 801, max: 1200 },
    ],
  },

  {
    id: "powerSource",
    label: "Power Source",
    type: "select",
    options: [
      { id: "electric-bi-energy", label: "Electric & Bi-Energy" },
      { id: "battery-operated", label: "Battery Operated" },
      { id: "diesel-operated", label: "Diesel Operated" },
      { id: "battery-bi-energy", label: "Battery & Bi-Energy" },
      {
        id: "battery-fuel-electric",
        label: "Battery Operated & Fuel Electric",
      },
      {
        id: "battery-or-bi-energy",
        label: "Battery Or Bi-Energy Operated",
      },
      {
        id: "battery-or-fuel-electric",
        label: "Battery Or Fuel Electric Operated",
      },
    ],
  },

  {
    id: "machineWidth",
    label: "Machine Width",
    type: "range",
    options: [
      { id: "0-4", label: "0 ft - 4 ft", min: 0, max: 4 },
      { id: "5-8", label: "5 ft - 8 ft", min: 5, max: 8 },
      { id: "9-12", label: "9 ft - 12 ft", min: 9, max: 12 },
      { id: "13-16", label: "13 ft - 16 ft", min: 13, max: 16 },
    ],
  },

  {
    id: "machineLength",
    label: "Machine Length",
    type: "range",
    options: [
      { id: "0-15", label: "0 ft - 15 ft", min: 0, max: 15 },
      { id: "16-30", label: "16 ft - 30 ft", min: 16, max: 30 },
      { id: "31-45", label: "31 ft - 45 ft", min: 31, max: 45 },
      { id: "46-60", label: "46 ft - 60 ft", min: 46, max: 60 },
      { id: "61-75", label: "61 ft - 75 ft", min: 61, max: 75 },
    ],
  },
];