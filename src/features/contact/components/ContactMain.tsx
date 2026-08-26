'use client';

import ContactForm from '@/shared/component/ContactForm';
import { Mail, MapPin, Phone, Clock, ArrowRight } from 'lucide-react';

export default function ContactMain() {
  return (
    <section className="bg-white py-20" id="contact-main">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">

        {/* Head Office */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#0066B3]">
              <MapPin size={24} />
            </div>

            <h2 className="text-2xl font-bold text-[#003B73]">
              Head Office
            </h2>
          </div>

          <h3 className="font-semibold text-slate-900">
            Maco Corporation (India) Pvt. Ltd.
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
           2/5, Sarat Bose Road
            <br />
          Sukh Sagar, 7th Floor Suite, No. 7A, Ballygunge Circular Rd, Sreepally, Bhowanipore, Kolkata, West Bengal 700020
          </p>

          <div className="mt-7 space-y-4 text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <Phone size={17} className="text-[#0066B3]" />
              <span>+91 20 4900 6200</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={17} className="text-[#0066B3]" />
              <span>info@macocorporation.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Clock size={17} className="text-[#0066B3]" />
              <span>Mon – Fri · 9:00 AM to 6:00 PM</span>
            </div>
          </div>

          {/* Map */}
          <div className="mt-8 h-56 overflow-hidden rounded-xl border border-slate-200">
            <iframe
              title="MACO Corporation Head Office"
              src="https://www.google.com/maps?q=Maco%20Corporation%20India%20Pvt%20Ltd&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* Contact Form */}
        {/* <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#003B73]">
              Send Us a Message
            </h2>

            <div className="mt-3 h-1 w-12 bg-orange-400" />
          </div>

          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Full Name*"
                className="h-12 rounded-lg border border-slate-200 px-4 text-sm outline-none transition focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/10"
              />

              <input
                type="text"
                placeholder="Website / Company"
                className="h-12 rounded-lg border border-slate-200 px-4 text-sm outline-none transition focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/10"
              />

              <input
                type="email"
                placeholder="Email Address*"
                className="h-12 rounded-lg border border-slate-200 px-4 text-sm outline-none transition focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/10"
              />

              <input
                type="tel"
                placeholder="Phone Number*"
                className="h-12 rounded-lg border border-slate-200 px-4 text-sm outline-none transition focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/10"
              />
            </div>

            <select
              defaultValue=""
              className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-500 outline-none transition focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/10"
            >
              <option value="" disabled>
                Select Subject*
              </option>
              <option>General Enquiry</option>
              <option>Product Enquiry</option>
              <option>Service & Support</option>
              <option>Rental Enquiry</option>
              <option>Partnership</option>
            </select>

            <textarea
              placeholder="Your Message*"
              rows={6}
              className="w-full resize-none rounded-lg border border-slate-200 px-4 py-4 text-sm outline-none transition focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/10"
            />

            <label className="flex items-start gap-3 text-xs text-slate-500">
              <input type="checkbox" className="mt-0.5" />

              <span>
                Sign up to receive industry updates and resources from Maco
                Corporation
              </span>
            </label>

            <button
              type="submit"
              className="inline-flex h-12 items-center gap-3 rounded-lg bg-[#0066B3] px-7 text-sm font-semibold text-white transition hover:bg-[#00579A]"
            >
              Send Message
              <ArrowRight size={17} />
            </button>
          </form>
        </div> */}
        <ContactForm/>

      </div>
    </section>
  );
}