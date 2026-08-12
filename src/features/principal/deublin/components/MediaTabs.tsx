"use client";

import Link from "next/link";

import { mediaList } from "@/data/principals/deublin/media";
import { cn } from "@/lib/utils";

type MediaTabsProps = {
  basePath: string;
  selectedMedia?: string;
};

export default function MediaTabs({
  basePath,
  selectedMedia,
}: MediaTabsProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm  flex justify-center ">
      <div className="flex flex-wrap gap-3">
        {/* All Products */}
        <Link
          href={basePath}
          className={cn(
            "rounded-full border px-6 py-2.5 text-sm font-medium transition-all",
            !selectedMedia
              ? "border-[#0066B3] bg-[#0066B3] text-white"
              : "border-slate-300 bg-white text-slate-700 hover:border-[#0066B3] hover:bg-[#0066B3]/5 hover:text-[#0066B3]"
          )}
        >
          All Products
        </Link>

        {/* Media Tabs */}
        {mediaList.map((media) => {
          const active = selectedMedia === media.id;

          return (
            <Link
              key={media.id}
              href={`${basePath}/${media.id}`}
              className={cn(
                "rounded-full border px-6 py-2.5 text-sm font-medium transition-all",
                active
                  ? "border-[#0066B3] bg-[#0066B3] text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-[#0066B3] hover:bg-[#0066B3]/5 hover:text-[#0066B3]"
              )}
            >
              {media.label}
            </Link>
          );
        })}
      </div>
    </section>
  );
}