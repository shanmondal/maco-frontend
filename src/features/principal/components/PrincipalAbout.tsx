import { CheckCircle2 } from "lucide-react";

import Container from "@/shared/layout/Container";

interface PrincipalAboutProps {
  principal: {
    principal: string;
    about?: {
      title: string;
      description: string;
      highlights: string[];
    };
  };
}

export default function PrincipalAbout({
  principal,
}: PrincipalAboutProps) {
  if (!principal.about) return null;

  return (
    <section className=" bg-amber-500">
      
        <div className="overflow-hidden   bg-white shadow-sm w-full">
          <div className="grid lg:grid-cols-[1.6fr_0.8fr]">
            {/* Left */}
            <div className="p-8 lg:p-12">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#0066B3]">
                About {principal.principal}
              </span>

              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {principal.about.title}
              </h2>

              <div className="mt-6 space-y-5 text-[16px] leading-8 text-slate-600">
                <p>{principal.about.description}</p>
              </div>
            </div>

            {/* Right */}
            <div className="bg-[#F7FAFD] p-8 lg:p-10">
              <h3 className="text-xl font-semibold text-slate-900">
                Why Choose {principal.principal}?
              </h3>

              <div className="mt-8 space-y-5">
                {principal.about.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-1 rounded-full bg-[#0066B3]/10 p-1">
                      <CheckCircle2
                        size={16}
                        className="text-[#0066B3]"
                      />
                    </div>

                    <p className="text-sm leading-6 text-slate-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
  
    </section>
  );
}