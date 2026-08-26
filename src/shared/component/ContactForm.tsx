"use client";

type ContactFormProps = {
  processOptions?: string[];
  productOptions?: string[];
};

export default function ContactForm({
  processOptions = [],
  productOptions = [],
}: ContactFormProps) {
  return (
    <div className="h-full  border border-slate-200 bg-white p-8 shadow-sm">
      <h3 className="text-2xl font-bold text-slate-900">
        Send Your Requirement
      </h3>

      <p className="mt-2 mb-8 text-sm text-slate-500">
        Our engineering team will get back to you shortly.
      </p>

      <form className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <Input placeholder="Full Name*" />

          <Input placeholder="Company*" />
  <Input placeholder="Mobile Number*" />
          

          <Input
            type="email"
            placeholder="Email*"
          />
<Input placeholder="Location" />
        

          {/* <select className="h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-primary">
            <option value="">Steel Process Area*</option>

            {processOptions.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select> */}
{/* 
          <select className="h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-primary">
            <option value="">Product Interest</option>

            {productOptions.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select> */}

          <div />
        </div>

        <textarea
          rows={5}
          placeholder="Your Message*"
          className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-primary"
        />

        <label className="flex items-center gap-3 text-sm text-slate-600">
          <input
            type="checkbox"
            className="h-4 w-4 rounded"
          />

          I agree to the privacy policy.
        </label>

        <button
          type="submit"
          className="h-12 rounded-xl bg-primary px-8 font-semibold text-white transition hover:bg-primary/90"
        >
          Submit Enquiry
        </button>
      </form>
    </div>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

function Input(props: InputProps) {
  return (
    <input
      {...props}
      className="h-12 w-full rounded-xl border border-slate-300 px-4 text-sm outline-none transition focus:border-primary"
    />
  );
}