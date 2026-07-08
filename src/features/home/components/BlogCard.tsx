import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

type BlogCardProps = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
};

export default function BlogCard({
  category,
  title,
  excerpt,
  image,
  date,
}: BlogCardProps) {
  return (
   <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
     <div className="relative h-56 overflow-hidden">
     <Image
  src={image}
  alt={title}
  fill
  className="object-cover transition duration-500 group-hover:scale-105"
/>
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {category}
          </span>

          <span className="text-sm text-slate-500">{date}</span>
        </div>

        <h3 className="line-clamp-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-primary">
          {title}
        </h3>

        <p className="line-clamp-3 text-sm leading-7 text-slate-600">
          {excerpt}
        </p>

        <button className="inline-flex items-center gap-2 font-semibold text-primary transition-all group-hover:gap-3">
          Read Article
          <ArrowRight size={18} />
        </button>
      </div>
    </article>
  );
}