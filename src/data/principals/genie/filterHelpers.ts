import type {
  GenieFilters,
  GenieProduct,
} from "./types";

import type { GenieFilterOption } from "./filters";

function matchesRange(
  value: number | undefined,
  option: GenieFilterOption
): boolean {
  if (value === undefined) return false;

  if (option.min !== undefined && value < option.min) {
    return false;
  }

  if (option.max !== undefined && value > option.max) {
    return false;
  }

  return true;
}

export function getFilteredProducts(
  products: GenieProduct[],
  filters: GenieFilters
): GenieProduct[] {
  return products.filter((product) => {
    // Max Working Height
    if (filters.workingHeight.length > 0) {
      const matches = filters.workingHeight.some((optionId) => {
        const [min, max] = optionId.split("-").map(Number);

        return (
          product.maxWorkingHeightFt >= min &&
          product.maxWorkingHeightFt <= max
        );
      });

      if (!matches) return false;
    }

    // Max Horizontal Reach
    if (filters.horizontalReach.length > 0) {
      if (product.maxHorizontalReachM === undefined) {
        return false;
      }

      const valueFt = product.maxHorizontalReachM * 3.28084;

      const matches = filters.horizontalReach.some((optionId) => {
        const [min, max] = optionId.split("-").map(Number);

        return valueFt >= min && valueFt <= max;
      });

      if (!matches) return false;
    }

    // Platform Capacity
    if (filters.platformCapacity.length > 0) {
      const matches = filters.platformCapacity.some((optionId) => {
        const [min, max] = optionId.split("-").map(Number);

        return (
          product.platformCapacityKg >= min &&
          product.platformCapacityKg <= max
        );
      });

      if (!matches) return false;
    }

// Power Source
if (filters.powerSource.length > 0) {
  if (!product.powerSource) return false;

  const normalizePowerSource = (value: string) =>
    value
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "");

  const productPowerSource = normalizePowerSource(
    product.powerSource
  );

  const matches = filters.powerSource.some(
    (value) =>
      normalizePowerSource(value) === productPowerSource
  );

  if (!matches) return false;
}

    // Machine Width
    if (filters.machineWidth.length > 0) {
      if (product.machineWidthM === undefined) {
        return false;
      }

      const valueFt = product.machineWidthM * 3.28084;

      const matches = filters.machineWidth.some((optionId) => {
        const [min, max] = optionId.split("-").map(Number);

        return valueFt >= min && valueFt <= max;
      });

      if (!matches) return false;
    }

    // Machine Length
    if (filters.machineLength.length > 0) {
      if (product.machineLengthM === undefined) {
        return false;
      }

      const valueFt = product.machineLengthM * 3.28084;

      const matches = filters.machineLength.some((optionId) => {
        const [min, max] = optionId.split("-").map(Number);

        return valueFt >= min && valueFt <= max;
      });

      if (!matches) return false;
    }

    return true;
  });
}