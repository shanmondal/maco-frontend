import type {
  DeublinProduct,
  Filters,
  MediaType,
} from "./types";


export function isPressureInRange(
  pressure: number,
  range: string
): boolean {
  switch (range) {
    case "Less Than 10 Bar":
      return pressure < 10;

    case "10-16 Bar":
      return pressure >= 10 && pressure <= 16;

    case "17-33 Bar":
      return pressure >= 17 && pressure <= 33;

    case "34-51 Bar":
      return pressure >= 34 && pressure <= 51;

    case "52-68 Bar":
      return pressure >= 52 && pressure <= 68;

    case "69-102 Bar":
      return pressure >= 69 && pressure <= 102;

    case "More Than 102 Bar":
      return pressure > 102;

    default:
      return false;
  }
}

export function isTemperatureMatch(
  temperature: number,
  selected: string
): boolean {
  switch (selected) {
    case "71 °C":
      return temperature === 71;

    case "80 °C":
      return temperature === 80;

    case "93 °C":
      return temperature === 93;

    case "121 °C":
      return temperature === 121;

    case "205 °C":
      return temperature === 205;

    case "Not Applicable":
      return temperature === 0;

    default:
      return false;
  }
}


export function getFilteredProducts(
  products: DeublinProduct[],
  media: MediaType,
  filters: Filters
) {
  return products.filter((product) => {
    const specification = product.media[media];

    if (!specification) return false;

    // Pressure

    if (filters.pressure.length > 0) {
      if (specification.maxPressure === undefined) return false;
      const matchesPressure = filters.pressure.some((range) =>
        isPressureInRange(specification.maxPressure!, range)
      );

      if (!matchesPressure) return false;
    }

// Temperature
    if (filters.temperature.length > 0) {
      if (specification.maxTemperature === undefined) return false;
      const matchesTemperature = filters.temperature.some((value) =>
        isTemperatureMatch(specification.maxTemperature!, value)
      );

      if (!matchesTemperature) return false;
    }

return true;

   

    return true;
  });
}