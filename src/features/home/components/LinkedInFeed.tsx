import {
  ArrowUpRight,
  ExternalLink,
  ThumbsUp,
  MessageCircle,
  Repeat2,
} from 'lucide-react';

const posts = [
  {
    id: 1,
    text: 'Maco Corporation successfully delivered industrial lifting solutions for a leading steel manufacturing plant, improving operational efficiency and safety.',
    time: '2 days ago',
    likes: 148,
    comments: 23,
    shares: 12,
  },
  {
    id: 2,
    text: 'Our partnership with Sheffield Industrial Saws continues to bring world-class circular saw technology to the Indian steel industry.',
    time: '5 days ago',
    likes: 312,
    comments: 41,
    shares: 18,
  },
  {
    id: 3,
    text: 'Maco Genie aerial work platforms are supporting infrastructure projects across India with improved safety and productivity.',
    time: '1 week ago',
    likes: 89,
    comments: 14,
    shares: 7,
  },
];

export default function LinkedInFeed() {
  return (
    <aside className="sticky top-28 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
      <div className="border-b bg-gradient-to-r from-[#0A66C2] to-blue-700 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blue-100">
              Social Feed
            </p>

            <h3 className="mt-2 text-2xl font-bold">Maco Corporation</h3>
          </div>

          <div className="rounded-xl bg-white/15 p-3 backdrop-blur">
            <ExternalLink size={18} />
          </div>
        </div>
      </div>

      <div className="max-h-[760px] space-y-5 overflow-y-auto p-5">
        {posts.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl border border-slate-200 p-5 transition hover:border-primary hover:shadow-md"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-slate-900">
                  Maco Corporation
                </h4>

                <p className="text-sm text-slate-500">{post.time}</p>
              </div>

              <div className="rounded-full bg-blue-50 p-2 text-primary">
                <ArrowUpRight size={16} />
              </div>
            </div>

            <p className="text-sm leading-7 text-slate-700">{post.text}</p>

            <div className="mt-5 flex items-center gap-5 border-t pt-4 text-sm text-slate-500">
              <div className="flex items-center gap-1">
                <ThumbsUp size={16} />
                {post.likes}
              </div>

              <div className="flex items-center gap-1">
                <MessageCircle size={16} />
                {post.comments}
              </div>

              <div className="flex items-center gap-1">
                <Repeat2 size={16} />
                {post.shares}
              </div>
            </div>
          </article>
        ))}
      </div>

      <a
        href="https://www.linkedin.com/company/maco-corporation-india/"
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 border-t p-5 font-semibold text-primary transition hover:bg-slate-50"
      >
        Follow on LinkedIn
        <ArrowUpRight size={18} />
      </a>
    </aside>
  );
}
