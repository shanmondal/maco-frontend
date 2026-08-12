"use client";

import { useState } from "react";

import {
  genieFilters,
  type GenieFilterDefinition,
} from "@/data/principals/genie/filters";

import type { GenieFilters } from "@/data/principals/genie/types";

type GenieSidebarFiltersProps = {
  filters: GenieFilters;
  onChange: (filters: GenieFilters) => void;
};

export default function GenieSidebarFilters({
  filters,
  onChange,
}: GenieSidebarFiltersProps) {
  const [openSections, setOpenSections] = useState<
    Record<string, boolean>
  >({
    workingHeight: true,
  });

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleOptionChange = (
    filter: GenieFilterDefinition,
    optionId: string
  ) => {
    const currentValues = filters[filter.id];

    const updatedValues = currentValues.includes(optionId)
      ? currentValues.filter((value) => value !== optionId)
      : [...currentValues, optionId];

    onChange({
      ...filters,
      [filter.id]: updatedValues,
    });
  };

  const clearAll = () => {
    onChange({
      workingHeight: [],
      horizontalReach: [],
      platformCapacity: [],
      powerSource: [],
      machineWidth: [],
      machineLength: [],
    });
  };

  const activeFilterCount = Object.values(filters).reduce(
    (total, values) => total + values.length,
    0
  );

  return (
    <aside className="w-full rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between rounded-t-2xl bg-[#0066B3] px-5 py-4">
        <div>
          <h3 className="text-sm font-bold tracking-wide text-white">
            FILTER BY
          </h3>

          {activeFilterCount > 0 && (
            <p className="mt-1 text-xs text-blue-100">
              {activeFilterCount} filter
              {activeFilterCount !== 1 ? "s" : ""} selected
            </p>
          )}
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold text-white underline underline-offset-2 hover:text-blue-100"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Filter Sections */}
      <div className="divide-y divide-slate-200">
        {genieFilters.map((filter) => {
          const isOpen = openSections[filter.id] ?? false;
          const selectedCount = filters[filter.id].length;

          return (
            <div key={filter.id}>
              {/* Section Header */}
              <button
                type="button"
                onClick={() => toggleSection(filter.id)}
                className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-slate-50"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-800">
                    {filter.label}
                  </span>

                  {selectedCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-50 px-1.5 text-[11px] font-semibold text-[#0066B3]">
                      {selectedCount}
                    </span>
                  )}
                </div>

                <span
                  className={`text-lg leading-none text-slate-500 transition-transform ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              {/* Options */}
              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-3">
                  <div className="space-y-1">
                    {filter.options.map((option) => {
                      const checked = filters[filter.id].includes(
                        option.id
                      );

                      return (
                        <label
                          key={option.id}
                          className={`flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 transition-colors ${
                            checked
                              ? "bg-blue-50"
                              : "hover:bg-white"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              handleOptionChange(
                                filter,
                                option.id
                              )
                            }
                            className="h-4 w-4 rounded border-slate-300 text-[#0066B3] accent-[#0066B3] focus:ring-[#0066B3]"
                          />

                          <span
                            className={`text-sm ${
                              checked
                                ? "font-medium text-[#0066B3]"
                                : "text-slate-600"
                            }`}
                          >
                            {option.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}