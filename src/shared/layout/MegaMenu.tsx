// import Link from "next/link"; // or react-router-dom

// type MegaMenuProps = {
//   sections: {
//     title: string;
//     links: string[];
//     href?: string;
//   }[];
// };

// export default function MegaMenu({ sections }: MegaMenuProps) {
//   if (!sections?.length) return null;

//   return (
//     <div
//       className="
//         absolute
//         left-0
//         top-full
       
//         bg-white
//         shadow-xl
//         rounded-b-2xl
//         animate-in fade-in slide-in-from-top-2
//         duration-200
//         z-50
//         min-w-[200px]
//         w-auto
//       "
//     >
//       <div className="px-6 py-5">
//         {sections.map((section) => (
//           <div key={section.title}>
//             {/* Section heading — clickable if it has an href */}
//             {/* {section.href ? (
//               <Link
//                 href={section.href}
//                 className="block mb-3 text-xs font-bold uppercase tracking-widest text-[#0066B3] hover:text-orange-500 transition-colors border-b border-slate-100 pb-2"
//               >
//                 {section.title} →
//               </Link>
//             ) : (
//               <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#0066B3] border-b border-slate-100 pb-2">
//                 {section.title}
//               </p>
//             )} */}

//             <ul className="space-y-2.5">
//               {section.links.map((link) => (
//                 <li key={link}>
//                   <button className="text-left text-sm text-slate-600 hover:text-[#0066B3] hover:translate-x-1 transition-all duration-200 block">
//                     {link}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

type MegaMenuProps = {
  sections: {
    title: string;
    links: {
      title: string;
      href: string;
    }[];
    href?: string;
  }[];
};

export default function MegaMenu({ sections }: MegaMenuProps) {
  if (!sections?.length) return null;

  return (
    <div
      className="
        absolute
        left-[-100]
        top-11
        bg-white
        border-t
        border-slate-100
        shadow-xl
        rounded-b-2xl
        animate-in
        fade-in
        slide-in-from-top-2
        duration-200
        z-50
      "
    >
      <div className="px-8 py-6">
        {sections.map((section) => {
          // Split links into groups of 4
          const columns = [];

          for (let i = 0; i < section.links.length; i += 4) {
            columns.push(section.links.slice(i, i + 4));
          }

          return (
            <div key={section.title} className="flex gap-8">
              {columns.map((column, columnIndex) => (
                <ul
                  key={columnIndex}
                  className="w-[200px] space-y-0"
                >
                  {column.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="
                          group
                          flex
                          min-h-[52px]
                          items-center
                          justify-between
                          gap-4
                          border-b
                          border-slate-100
                          py-3
                          text-sm
                          font-medium
                          text-slate-600
                          transition-all
                          duration-200
                          hover:text-[#0066B3]
                        "
                      >
                        <span>{link.title}</span>

                        <ChevronRight
                          size={16}
                          strokeWidth={1.8}
                          className="
                            shrink-0
                            text-slate-400
                            transition-transform
                            duration-200
                            group-hover:translate-x-1
                            group-hover:text-[#0066B3]
                          "
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}