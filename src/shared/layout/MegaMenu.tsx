
import Link from "next/link";


type MegaMenuProps = {
  sections: {
    title: string;
    links: string[];
    href?: string;
  }[];
};

export default function MegaMenu({ sections }: MegaMenuProps) {
  if (!sections?.length) return null;

  return (
    <div
      className="
        absolute
        left-0
        top-full
        w-full
        border-t
        border-slate-200
        bg-white
        shadow-xl
        animate-in
        fade-in
        slide-in-from-top-2
        duration-200
      "
    >
      <div className="mx-auto max-w-7xl px-8 py-8">
        <div className="grid grid-cols-4 gap-10">
          {sections.map((section) => (
            <div key={section.title}>
              <div className="mb-5 border-b border-slate-200 pb-3">
              {section.href ? (
  <Link
    href={section.href}
    className="block text-sm font-semibold uppercase tracking-wide text-primary transition-colors hover:text-orange-500"
  >
    {section.title}
  </Link>
) : (
  <span className="block text-sm font-semibold uppercase tracking-wide text-primary">
    {section.title}
  </span>
)}
              </div>

              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <button
                      className="
                        text-left
                        text-slate-600
                        transition-all
                        duration-200
                        hover:text-[#0066B3]
                        hover:translate-x-1
                      "
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}