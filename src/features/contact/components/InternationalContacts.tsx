import { Mail, Phone } from 'lucide-react';
import Image, { StaticImageData } from 'next/image';

type InternationalContact = {
  region: string;
  address: string;
  phone: string;
  email: string;
  icon: StaticImageData;
};

type InternationalContactsProps = {
  contacts: InternationalContact[];
};

export default function InternationalContacts({
  contacts,
}: InternationalContactsProps) {
  return (
    <section className="bg-slate-50 py-10">
      <div className="mx-auto max-w-8xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#003B73] sm:text-4xl">
            International Contacts
          </h2>

          <div className="mx-auto mt-4 h-1 w-12 bg-orange-400" />
        </div>

        {/* Contact Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {contacts.map((contact) => (
            <div
              key={contact.region}
              className="
                group
                rounded-2xl
                border border-slate-200
                bg-white
                px-6 py-2
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#0066B3]/20
                hover:shadow-lg
              "
            >
              {/* Region Icon */}
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#0066B3]">
                <Image src={contact.icon} height={50} width={50} alt={contact.region}  className="text-3xl font-semibold " />
                  
                </div>
              

              {/* Region */}
              <h3 className="mt-5 text-center text-lg font-bold text-[#003B73]">
                {contact.region}
              </h3>

              {/* Address */}
              <p className="mt-4 min-h-[70px] text-center text-sm leading-6 text-slate-600">
                {contact.address}
              </p>

              {/* Contact Details */}
              <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                <div className="flex items-start gap-3 text-sm text-slate-600">
                  <Phone
                    size={16}
                    className="mt-0.5 shrink-0 text-[#0066B3]"
                  />
                  <span>{contact.phone}</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-slate-600">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-[#0066B3]"
                  />
                  <span className="break-all">{contact.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}