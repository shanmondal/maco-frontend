import { ArrowRight } from 'lucide-react';
import { blogs } from '@/data/blogs';
import BlogCard from './BlogCard';
import FeaturedBlogCard from './FeaturedBlogCard';
import LinkedInFeed from './LinkedInFeed';
import Container from '@/shared/layout/Container';


export default function BlogSection() {
  const [featured, ...others] = blogs;

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-24 overflow-x-hidden">
      <Container>
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="mb-4 inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Insights & Updates
            </span>

            <h2 className="max-w-3xl text-4xl font-bold text-slate-900 md:text-5xl">
              Engineering knowledge, industry trends and company news
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Explore the latest developments in industrial engineering,
              automation, manufacturing, mining, steel and heavy equipment.
            </p>
          </div>

          <button className="inline-flex items-center gap-2 font-semibold text-primary transition hover:gap-3">
            View All Articles
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid gap-10 xl:grid-cols-[2fr_1fr]">
          {/* Left */}
          <div>
            <FeaturedBlogCard {...featured} />

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {others.map((blog) => (
                <BlogCard key={blog.id} {...blog} />
              ))}
            </div>
          </div>

          {/* Right */}
          <LinkedInFeed />
        </div>
      </Container>
    </section>
  );
}