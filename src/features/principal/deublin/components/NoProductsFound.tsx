import { SearchX } from "lucide-react";

export default function NoProductsFound() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
      <SearchX className="mb-4 h-14 w-14 text-slate-400" />

      <h3 className="text-2xl font-semibold text-slate-800">
        No matching products found
      </h3>

      <p className="mt-2 max-w-md text-slate-500">
        Try changing or clearing the selected filters to see more rotary union
        models.
      </p>
    </div>
  );
}