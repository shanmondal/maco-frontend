"use client";

import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormState {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  industry: string;
  enquiryType: string;
  requirement: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  requirement?: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const INDUSTRIES = [
  "Manufacturing",
  "Construction",
  "Mining & Quarrying",
  "Oil & Gas",
  "Logistics & Warehousing",
  "Agriculture",
  "Power & Energy",
  "Ports & Marine",
  "Other",
];

const ENQUIRY_TYPES = [
  "New Purchase",
  "Equipment Rental",
  "Service & Maintenance",
  "Spare Parts",
  "General Query",
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="cs-label">
      {children}
      {required && <span className="cs-required" aria-hidden="true"> *</span>}
    </label>
  );
}

function InputField({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
}: {
  id: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div className="cs-field-wrap">
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        className={`cs-input${error ? " cs-input--error" : ""}`}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={!!error}
      />
      {error && (
        <p id={`${id}-error`} className="cs-error-msg" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  id,
  value,
  onChange,
  options,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
}) {
  return (
    <div className="cs-select-wrap">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="cs-select"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <span className="cs-select-arrow" aria-hidden="true">
        <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
          <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    company: "",
    phone: "",
    industry: "",
    enquiryType: "",
    requirement: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (key: keyof FormState) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  function validate(): boolean {
    const next: FormErrors = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!form.email.trim()) {
      next.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email.";
    }
    if (!form.requirement.trim())
      next.requirement = "Please describe your requirement.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    setLoading(true);
    // Simulate async submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  return (
    <>
      {/* ── Scoped styles ── */}
      <style>{`
        /* Tokens */
        .cs-root {
          --navy: #0B2447;
          --navy-mid: #19376D;
          --amber: #E8821A;
          --amber-hover: #CF7216;
          --slate: #576CBC;
          --text-primary: #0F172A;
          --text-secondary: #475569;
          --text-muted: #94A3B8;
          --border: #CBD5E1;
          --border-focus: #19376D;
          --bg-section: #F8FAFC;
          --bg-card: #FFFFFF;
          --bg-accent: #EFF4FF;
          --radius: 6px;
          --shadow: 0 1px 3px rgba(0,0,0,.08), 0 4px 16px rgba(0,0,0,.06);
          --shadow-focus: 0 0 0 3px rgba(25,55,109,.18);

          font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
          background: var(--bg-section);
          padding: 64px 24px;
        }

        /* Layout */
        .cs-inner {
          max-width: 1120px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 32px;
          align-items: start;
        }

        /* ── Form card ── */
        .cs-form-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 48px;
          box-shadow: var(--shadow);
        }

        .cs-form-heading {
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.4px;
          margin: 0 0 6px;
        }

        .cs-form-sub {
          font-size: 14px;
          color: var(--text-secondary);
          margin: 0 0 36px;
          line-height: 1.6;
        }

        /* Field groups */
        .cs-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px 24px;
        }

        .cs-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .cs-field--full {
          grid-column: 1 / -1;
        }

        .cs-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          color: var(--text-secondary);
          /* Engineering-spec line treatment */
          padding-left: 8px;
          border-left: 2px solid var(--slate);
        }

        .cs-required {
          color: var(--amber);
        }

        .cs-field-wrap {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        /* Inputs */
        .cs-input,
        .cs-select {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          font-size: 14px;
          color: var(--text-primary);
          background: #FAFBFD;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
          box-sizing: border-box;
          font-family: inherit;
        }

        .cs-input::placeholder {
          color: var(--text-muted);
        }

        .cs-input:focus,
        .cs-select:focus {
          border-color: var(--border-focus);
          box-shadow: var(--shadow-focus);
          background: #fff;
        }

        .cs-input--error {
          border-color: #DC2626;
        }
        .cs-input--error:focus {
          box-shadow: 0 0 0 3px rgba(220,38,38,.15);
        }

        .cs-error-msg {
          font-size: 12px;
          color: #DC2626;
          margin: 0;
        }

        /* Select wrapper */
        .cs-select-wrap {
          position: relative;
        }

        .cs-select {
          appearance: none;
          -webkit-appearance: none;
          cursor: pointer;
          padding-right: 36px;
        }

        .cs-select-arrow {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
          display: flex;
          align-items: center;
        }

        /* Textarea */
        .cs-textarea {
          width: 100%;
          min-height: 120px;
          padding: 12px 14px;
          font-size: 14px;
          color: var(--text-primary);
          background: #FAFBFD;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          outline: none;
          resize: vertical;
          font-family: inherit;
          line-height: 1.6;
          transition: border-color 0.15s, box-shadow 0.15s;
          box-sizing: border-box;
        }
        .cs-textarea::placeholder { color: var(--text-muted); }
        .cs-textarea:focus {
          border-color: var(--border-focus);
          box-shadow: var(--shadow-focus);
          background: #fff;
        }
        .cs-textarea--error { border-color: #DC2626; }
        .cs-textarea--error:focus { box-shadow: 0 0 0 3px rgba(220,38,38,.15); }

        /* Submit */
        .cs-submit {
          margin-top: 28px;
          display: flex;
          align-items: center;
          gap: 8px;
          height: 48px;
          padding: 0 28px;
          background: var(--amber);
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          font-family: inherit;
          border: none;
          border-radius: var(--radius);
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
          letter-spacing: 0.1px;
        }
        .cs-submit:hover { background: var(--amber-hover); }
        .cs-submit:active { transform: scale(0.98); }
        .cs-submit:focus-visible { outline: 2px solid var(--amber); outline-offset: 2px; }
        .cs-submit:disabled { opacity: 0.6; cursor: not-allowed; }

        .cs-submit-icon {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
        }

        /* Success state */
        .cs-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 16px;
          min-height: 260px;
          padding: 40px;
        }
        .cs-success-icon {
          width: 56px;
          height: 56px;
          background: #DCFCE7;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cs-success h3 {
          font-size: 22px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }
        .cs-success p {
          font-size: 14px;
          color: var(--text-secondary);
          margin: 0;
          max-width: 320px;
        }

        /* ── Sidebar ── */
        .cs-sidebar {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cs-contact-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 32px;
          box-shadow: var(--shadow);
        }

        .cs-contact-heading {
          font-size: 18px;
          font-weight: 700;
          color: var(--navy);
          margin: 0 0 24px;
          letter-spacing: -0.2px;
        }

        .cs-contact-items {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .cs-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 14px 0;
          border-bottom: 1px solid var(--bg-section);
        }
        .cs-contact-item:last-child { border-bottom: none; }

        .cs-contact-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: var(--bg-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--navy-mid);
        }

        .cs-contact-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .cs-contact-sub {
          font-size: 12px;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-top: 2px;
        }

        /* Quote card */
        .cs-quote-card {
          background: var(--navy);
          border-radius: 12px;
          padding: 28px 32px;
          position: relative;
          overflow: hidden;
        }

        .cs-quote-card::before {
          content: '"';
          position: absolute;
          top: -12px;
          left: 20px;
          font-size: 100px;
          color: rgba(255,255,255,.07);
          font-family: Georgia, serif;
          line-height: 1;
          pointer-events: none;
        }

        .cs-quote-text {
          font-size: 14px;
          line-height: 1.7;
          color: rgba(255,255,255,.88);
          margin: 0 0 16px;
          font-style: italic;
        }

        .cs-quote-author {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: var(--amber);
        }

        /* Offices strip */
        .cs-offices {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 8px;
        }

        .cs-office-tag {
          font-size: 11px;
          font-weight: 500;
          background: var(--bg-section);
          color: var(--text-secondary);
          padding: 3px 9px;
          border-radius: 100px;
          border: 1px solid var(--border);
        }

        /* Divider with spacing */
        .cs-row-gap { margin-top: 20px; }

        /* ── Responsive ── */
        @media (max-width: 900px) {
          .cs-inner {
            grid-template-columns: 1fr;
          }
          .cs-sidebar {
            flex-direction: row;
            flex-wrap: wrap;
          }
          .cs-contact-card { flex: 1 1 300px; }
          .cs-quote-card { flex: 1 1 260px; }
        }

        @media (max-width: 640px) {
          .cs-root { padding: 40px 16px; }
          .cs-form-card { padding: 28px 20px; }
          .cs-grid-2 { grid-template-columns: 1fr; }
          .cs-form-heading { font-size: 22px; }
          .cs-sidebar { flex-direction: column; }
          .cs-contact-card, .cs-quote-card { flex: unset; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cs-submit { transition: none; }
          .cs-input, .cs-select, .cs-textarea { transition: none; }
        }
      `}</style>

      <section className="cs-root" aria-labelledby="cs-heading">
        <div className="cs-inner">

          {/* ── Form card ── */}
          <div className="cs-form-card">
            {submitted ? (
              <div className="cs-success">
                <div className="cs-success-icon">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M6 14l6 6 10-10" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Enquiry Received</h3>
                <p>
                  Thank you! Our team will review your requirement and get back
                  to you within one business day.
                </p>
              </div>
            ) : (
              <>
                <h2 id="cs-heading" className="cs-form-heading">
                  Send us your requirement
                </h2>
                <p className="cs-form-sub">
                  Fill in the form and our team will reach out with the right
                  solution for your industry.
                </p>

                <div className="cs-grid-2">
                  {/* Full name */}
                  <div className="cs-field">
                    <FieldLabel htmlFor="cs-fullname" required>Full Name</FieldLabel>
                    <InputField
                      id="cs-fullname"
                      placeholder="John Doe"
                      value={form.fullName}
                      onChange={set("fullName")}
                      error={errors.fullName}
                      autoComplete="name"
                    />
                  </div>

                  {/* Email */}
                  <div className="cs-field">
                    <FieldLabel htmlFor="cs-email" required>Email Address</FieldLabel>
                    <InputField
                      id="cs-email"
                      type="email"
                      placeholder="john@company.com"
                      value={form.email}
                      onChange={set("email")}
                      error={errors.email}
                      autoComplete="email"
                    />
                  </div>

                  {/* Company */}
                  <div className="cs-field">
                    <FieldLabel htmlFor="cs-company">Company</FieldLabel>
                    <InputField
                      id="cs-company"
                      placeholder="Your Company Ltd."
                      value={form.company}
                      onChange={set("company")}
                      autoComplete="organization"
                    />
                  </div>

                  {/* Phone */}
                  <div className="cs-field">
                    <FieldLabel htmlFor="cs-phone">Phone</FieldLabel>
                    <InputField
                      id="cs-phone"
                      type="tel"
                      placeholder="+91 98765 00000"
                      value={form.phone}
                      onChange={set("phone")}
                      autoComplete="tel"
                    />
                  </div>

                  {/* Industry */}
                  <div className="cs-field">
                    <FieldLabel htmlFor="cs-industry">Industry</FieldLabel>
                    <SelectField
                      id="cs-industry"
                      value={form.industry}
                      onChange={set("industry")}
                      options={INDUSTRIES}
                      placeholder="Select Industry"
                    />
                  </div>

                  {/* Enquiry Type */}
                  <div className="cs-field">
                    <FieldLabel htmlFor="cs-enquiry">Enquiry Type</FieldLabel>
                    <SelectField
                      id="cs-enquiry"
                      value={form.enquiryType}
                      onChange={set("enquiryType")}
                      options={ENQUIRY_TYPES}
                      placeholder="Select Type"
                    />
                  </div>

                  {/* Requirement */}
                  <div className="cs-field cs-field--full cs-row-gap">
                    <FieldLabel htmlFor="cs-requirement" required>
                      Your Requirement
                    </FieldLabel>
                    <div className="cs-field-wrap">
                      <textarea
                        id="cs-requirement"
                        placeholder="Describe your project needs, product specifications, or questions..."
                        value={form.requirement}
                        onChange={(e) => set("requirement")(e.target.value)}
                        className={`cs-textarea${errors.requirement ? " cs-textarea--error" : ""}`}
                        rows={4}
                        aria-describedby={errors.requirement ? "cs-requirement-error" : undefined}
                        aria-invalid={!!errors.requirement}
                      />
                      {errors.requirement && (
                        <p id="cs-requirement-error" className="cs-error-msg" role="alert">
                          {errors.requirement}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="cs-submit"
                  onClick={handleSubmit}
                  disabled={loading}
                  aria-busy={loading}
                >
                  {loading ? (
                    <>
                      <svg className="cs-submit-icon" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,.4)" strokeWidth="2" />
                        <path d="M8 2a6 6 0 0 1 6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round">
                          <animateTransform attributeName="transform" type="rotate" from="0 8 8" to="360 8 8" dur="0.8s" repeatCount="indefinite" />
                        </path>
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <svg className="cs-submit-icon" viewBox="0 0 16 16" fill="none">
                        <path d="M2 8h12M9 4l5 4-5 4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </>
                  )}
                </button>
              </>
            )}
          </div>

          {/* ── Sidebar ── */}
          <aside className="cs-sidebar" aria-label="Direct contact information">

            <div className="cs-contact-card">
              <h3 className="cs-contact-heading">Direct Contact</h3>
              <div className="cs-contact-items">

                {/* Phone */}
                <div className="cs-contact-item">
                  <div className="cs-contact-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 3a1 1 0 0 1 1-1h1.6a1 1 0 0 1 .97.757l.5 2a1 1 0 0 1-.29.98L4.9 6.6a9.03 9.03 0 0 0 4.5 4.5l.863-.88a1 1 0 0 1 .98-.29l2 .5A1 1 0 0 1 14 11.4V13a1 1 0 0 1-1 1C6.373 14 2 9.627 2 4V3z" fill="currentColor" />
                    </svg>
                  </div>
                  <div>
                    <p className="cs-contact-label">1800 890 6226</p>
                    <p className="cs-contact-sub">Mon – Sat: 9 AM – 6 PM IST</p>
                  </div>
                </div>

                {/* Email */}
                <div className="cs-contact-item">
                  <div className="cs-contact-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="1" y="3" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M1 5l7 5 7-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="cs-contact-label">sales@maco.in</p>
                    <p className="cs-contact-sub">Global Enquiries</p>
                  </div>
                </div>

                {/* Location */}
                <div className="cs-contact-item">
                  <div className="cs-contact-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 1a5 5 0 0 1 5 5c0 3.5-5 9-5 9S3 9.5 3 6a5 5 0 0 1 5-5z" stroke="currentColor" strokeWidth="1.4" />
                      <circle cx="8" cy="6" r="1.5" fill="currentColor" />
                    </svg>
                  </div>
                  <div>
                    <p className="cs-contact-label">Head Office — Mumbai</p>
                    <div className="cs-offices">
                      {["Kolkata", "Delhi", "Chennai", "Hyderabad"].map((city) => (
                        <span key={city} className="cs-office-tag">{city}</span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Quote */}
            <div className="cs-quote-card">
              <p className="cs-quote-text">
                Our commitment to quality ensures every solution we deliver is a
                true partnership in your progress.
              </p>
              <p className="cs-quote-author">— MACO Corporation Leadership</p>
            </div>

          </aside>
        </div>
      </section>
    </>
  );
}