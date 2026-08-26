import {
  FaFacebook ,
  FaInstagramSquare ,
  FaLinkedin ,
  FaYoutube ,
  FaTwitter
} from 'react-icons/fa';

export default function SocialMediaSection() {
  return (
    <section className="bg-[#e8ebee] py-20">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-[#003B73] sm:text-4xl">
          Connect With Us
        </h2>

        <div className="mx-auto mt-4 h-1 w-12 bg-orange-400" />

        <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-600">
          Follow us on social media for the latest updates, industry insights,
          products and company news.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {/* Facebook */}
          <a
            href="https://www.facebook.com/macocorp/"
            aria-label="Facebook"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-[#0066B3] hover:text-[#0066B3] hover:shadow-md"
          >
            <FaFacebook size={21} />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/company/maco-corporation-india-pvtltd/"
            aria-label="LinkedIn"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-[#0066B3] hover:text-[#0066B3] hover:shadow-md"
          >
            <FaLinkedin size={21} />
          </a>

          {/* X / Twitter */}
          <a
            href="https://x.com/MacoCorporation"
            aria-label="X"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-[#0066B3] hover:text-[#0066B3] hover:shadow-md"
          >
            <span className="text-lg font-semibold">𝕏</span>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/macocorporation/"
            aria-label="Instagram"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-[#0066B3] hover:text-[#0066B3] hover:shadow-md"
          >
            <FaInstagramSquare size={21} />
          </a>

          {/* YouTube */}
          <a
            href="https://www.youtube.com/channel/UCsCvSHlm60xBUKfxlVJu0Jw/videos"
            aria-label="YouTube"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-[#0066B3] hover:text-[#0066B3] hover:shadow-md"
          >
            <FaYoutube size={21} />
          </a>
        </div>
      </div>
    </section>
  );
}