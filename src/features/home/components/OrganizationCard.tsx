import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

type OrganizationCardProps = {
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  logo?: string;
  badge?: string;
};

export default function OrganizationCard({
  title,
  subtitle,
  icon,
  logo,
  badge,
}: OrganizationCardProps) {
  return (
    <button
      className="
        group
        flex
        w-full
        items-center
        gap-4
        rounded-xl
        border
        border-slate-200
        bg-white
        p-4
        text-left
        transition-all
        duration-300
        hover:border-[#0066B3]/30
        hover:bg-slate-50
      "
    >
      <div
        className="
          flex
          h-12
          w-12
          shrink-0
          items-center
          justify-center
          rounded-xl
          border
          border-slate-200
          bg-white
        "
      >
        {logo ? (
          <Image
            src={logo}
            alt={title}
            className="max-h-8 max-w-8 object-contain"
          />
        ) : (
          icon
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-[#0A2540]">
          {title}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {subtitle}
        </p>
      </div>

      {badge && (
        <span
          className="
            rounded-full
            bg-blue-50
            px-2.5
            py-1
            text-xs
            font-semibold
            text-[#0066B3]
          "
        >
          {badge}
        </span>
      )}

      <ArrowRight
        className="
          h-4
          w-4
          text-slate-400
          transition-transform
          duration-300
          group-hover:translate-x-1
        "
      />
    </button>
  );
}