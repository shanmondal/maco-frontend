import { deublinFilters } from "@/data/principals/deublin/filters";

import FilterSection from "./FilterSection";
type Filters = {
  pressure: string[];
  temperature: string[];
};

type SidebarFiltersProps = {
  filters: Filters;
  onFiltersChange: React.Dispatch<React.SetStateAction<Filters>>;
};
export default function SidebarFilters({
  filters,
  onFiltersChange,
}: SidebarFiltersProps) {
  return (
    <aside className="sticky top-28 h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="bg-[#0066B3] px-5 py-4">
        <h2 className="text-sm font-bold uppercase tracking-wide text-white">
          Filter By
        </h2>
      </div>

      {/* Filters */}
      <div className="px-5 py-2">
      {deublinFilters.map((filter, index) => (
  <FilterSection
    key={filter.id}
    id={filter.id}
    title={filter.title}
    options={filter.options}
    selected={filters[filter.id as keyof Filters]}
    onChange={(values) =>
      onFiltersChange((prev) => ({
        ...prev,
        [filter.id]: values,
      }))
    }
    defaultOpen={index === 0}
  />
))}
      </div>
    </aside>
  );
}