'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

import { Checkbox } from '@/shared/ui/checkbox';
import { cn } from '@/lib/utils';

type FilterSectionProps = {
  id: string;
  title: string;
  options: readonly string[];
  selected: string[];
  onChange: (values: string[]) => void;
  defaultOpen?: boolean;
};

export default function FilterSection({
  title,
  options,
  selected,
  onChange,
  defaultOpen = false,
}: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-slate-200">
      {/* Header */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="text-sm font-semibold uppercase tracking-wide text-slate-800">
          {title}
        </span>

        {open ? (
          <ChevronDown className="h-5 w-5 text-slate-500" />
        ) : (
          <ChevronRight className="h-5 w-5 text-slate-500" />
        )}
      </button>

      {/* Body */}
      <div
        className={cn(
          'overflow-hidden transition-all duration-300',
          open ? 'max-h-[500px] pb-4' : 'max-h-0',
        )}
      >
        <div className="space-y-3">
          {options.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-3 text-sm text-slate-700"
            >
              <Checkbox
                checked={selected.includes(option)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    onChange([...selected, option]);
                  } else {
                    onChange(selected.filter((item) => item !== option));
                  }
                }}
              />

              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
