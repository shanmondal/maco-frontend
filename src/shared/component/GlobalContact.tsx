import Image, { StaticImageData } from "next/image";
import ContactForm from "./ContactForm";

type GlobalContactProps = {
  title: string;
  description: string;
  image: StaticImageData | string;
  processOptions?: string[];
  productOptions?: string[];
};

export default function GlobalContact({
  title,
  description,
  image,
  processOptions = [],
  productOptions = [],
}: GlobalContactProps) {
  return (
    <section className="">
      <div className="container mx-auto ">
        <div className="overflow-hidden  border border-slate-200 bg-white shadow-xl">
          <div className="grid lg:grid-cols-[1.05fr_1fr]">
            {/* Left */}
            <div className="relative min-h-[620px] ">
              <Image
                src={image}
                alt={title}
                fill
                priority
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#08244f]/95 via-[#0b2d63]/85 to-[#0b2d63]/40" />

              <div className="relative z-10 flex h-full flex-col  p-10 text-white">
                <div >
                  <h2 className="max-w-lg text-4xl font-bold leading-tight">
                    {title}
                  </h2>

                  <p className="mt-4 max-w-md text-slate-200 leading-7">
                    {description}
                  </p>
                </div>

                <div className="space-y-5 mt-10">
                  <InfoRow
                    title="MACO HEAD OFFICE"
                    value="2, Clive Row, 4th Floor, Kolkata – 700001, India"
                  />

                  <InfoRow
                    title="PHONE"
                    value="+91 33 2221 5100"
                  />

                  <InfoRow
                    title="EMAIL"
                    value="info@macocorporation.com"
                  />

                  <InfoRow
                    title="WEBSITE"
                    value="www.macocorporation.com"
                  />
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="bg-white  ">
              <ContactForm
                processOptions={processOptions}
                productOptions={productOptions}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type InfoRowProps = {
  title: string;
  value: string;
};

function InfoRow({ title, value }: InfoRowProps) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
        {title}
      </div>

      <p className="mt-2 text-base text-slate-200">
        {value}
      </p>
    </div>
  );
}