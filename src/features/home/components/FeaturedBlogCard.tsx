import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

type FeaturedBlogCardProps = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
};

export default function FeaturedBlogCard({
  category,
  title,
  excerpt,
  image,
  date,
}: FeaturedBlogCardProps) {
  return (
  <article className="group relative h-[420px] overflow-hidden rounded-3xl">
      <Image
        src={image}
        alt={title}
        fill
        className=" object-cover transition duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
        <div className="mb-5 flex items-center justify-between">
          <span className="rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur">
            {category}
          </span>

          <span className="text-sm text-slate-200">{date}</span>
        </div>

        <h2 className="mb-4 text-3xl font-bold leading-tight">
          {title}
        </h2>

        <p className="mb-6 max-w-2xl text-slate-200">
          {excerpt}
        </p>

        <button className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition hover:gap-3">
          Read Article
          <ArrowRight size={18} />
        </button>
      </div>
    </article>
  );
}