"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface FormValues {
  name: string;
  company: string;
  email: string;
  inquiryType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  company: "",
  email: "",
  inquiryType: SITE_CONFIG.inquiryTypes[0],
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (values.company.trim().length < 2) {
    errors.company = "Please enter your company or advertiser name.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid business email address.";
  }
  if (!values.inquiryType) {
    errors.inquiryType = "Please select an inquiry type.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please provide an overview of your inquiry (at least 10 characters).";
  }

  return errors;
}

export function ContactSection() {
  const { contact } = SITE_CONFIG;
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...values });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setValues(initialValues);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="bg-brand-offwhite py-20 text-brand-black md:py-28 scroll-mt-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-brand-red" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-brand-navy/70 uppercase">
                  {contact.eyebrow}
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.025em] text-brand-black md:text-4xl lg:leading-[1.14]">
                {contact.headline}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-brand-navy/75">
                {contact.description}
              </p>

              <div className="mt-8 border-t border-brand-navy/12 pt-6">
                <p className="font-mono text-[11px] tracking-[0.16em] text-brand-navy/55 uppercase">
                  PARTNERSHIP INQUIRY SCOPE
                </p>
                <ul className="mt-4 space-y-3">
                  {contact.guidelines.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-brand-navy/80"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-red"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-8 border border-brand-navy/12 bg-brand-white p-4 font-mono text-[11px] leading-relaxed text-brand-navy/70">
                {contact.formNote}
              </p>
            </Reveal>
          </div>

          {/* Right Form / Demo Success Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="border border-brand-navy/15 bg-brand-white p-8 md:p-10">
                {submittedData ? (
                  <div role="status" aria-live="polite" className="space-y-6">
                    <div className="flex items-start gap-4 border-b border-brand-navy/12 pb-6">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-brand-red"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-mono text-xs tracking-[0.16em] text-brand-red uppercase">
                          DEMO SUBMISSION PREVIEW
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-brand-black">
                          Thank you, {submittedData.name}.
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                          Your business inquiry passed frontend validation in this static demonstration. No email was sent and no information was transmitted externally.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 gap-4 border border-brand-navy/12 bg-brand-offwhite/60 p-5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-brand-navy/55 uppercase">
                          NAME
                        </dt>
                        <dd className="mt-1 font-medium text-brand-black">
                          {submittedData.name}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-brand-navy/55 uppercase">
                          COMPANY
                        </dt>
                        <dd className="mt-1 font-medium text-brand-black">
                          {submittedData.company}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-brand-navy/55 uppercase">
                          EMAIL
                        </dt>
                        <dd className="mt-1 font-medium text-brand-black">
                          {submittedData.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-brand-navy/55 uppercase">
                          INQUIRY TYPE
                        </dt>
                        <dd className="mt-1 font-medium text-brand-black">
                          {submittedData.inquiryType}
                        </dd>
                      </div>
                      <div className="sm:col-span-2 border-t border-brand-navy/10 pt-3">
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-brand-navy/55 uppercase">
                          MESSAGE
                        </dt>
                        <dd className="mt-1 text-brand-navy/85">
                          {submittedData.message}
                        </dd>
                      </div>
                    </dl>

                    <div>
                      <Button type="button" variant="dark" size="md" onClick={handleReset}>
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset Demo Form</span>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="border-b border-brand-navy/12 pb-4">
                      <p className="font-mono text-xs tracking-[0.16em] text-brand-navy/60 uppercase">
                        BUSINESS INQUIRY FORM
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] tracking-[0.12em] text-brand-navy/80 uppercase"
                        >
                          Name <span className="text-brand-red">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => handleFieldChange("name", e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          placeholder="Jordan Taylor"
                          className={cn(
                            "mt-2 w-full rounded-[2px] border bg-brand-offwhite/40 px-3.5 py-2.5 text-sm text-brand-black placeholder:text-brand-navy/40 focus:border-brand-black focus:bg-brand-white focus:outline-none",
                            errors.name ? "border-brand-red" : "border-brand-navy/20"
                          )}
                        />
                        {errors.name && (
                          <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-brand-red">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block font-mono text-[11px] tracking-[0.12em] text-brand-navy/80 uppercase"
                        >
                          Company <span className="text-brand-red">*</span>
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          value={values.company}
                          onChange={(e) => handleFieldChange("company", e.target.value)}
                          aria-invalid={Boolean(errors.company)}
                          aria-describedby={errors.company ? "contact-company-error" : undefined}
                          placeholder="Enterprise Financial Corp."
                          className={cn(
                            "mt-2 w-full rounded-[2px] border bg-brand-offwhite/40 px-3.5 py-2.5 text-sm text-brand-black placeholder:text-brand-navy/40 focus:border-brand-black focus:bg-brand-white focus:outline-none",
                            errors.company ? "border-brand-red" : "border-brand-navy/20"
                          )}
                        />
                        {errors.company && (
                          <p id="contact-company-error" role="alert" className="mt-1.5 text-xs text-brand-red">
                            {errors.company}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] tracking-[0.12em] text-brand-navy/80 uppercase"
                        >
                          Email <span className="text-brand-red">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => handleFieldChange("email", e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          placeholder="name@company.com"
                          className={cn(
                            "mt-2 w-full rounded-[2px] border bg-brand-offwhite/40 px-3.5 py-2.5 text-sm text-brand-black placeholder:text-brand-navy/40 focus:border-brand-black focus:bg-brand-white focus:outline-none",
                            errors.email ? "border-brand-red" : "border-brand-navy/20"
                          )}
                        />
                        {errors.email && (
                          <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-brand-red">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-inquiryType"
                          className="block font-mono text-[11px] tracking-[0.12em] text-brand-navy/80 uppercase"
                        >
                          Inquiry Type <span className="text-brand-red">*</span>
                        </label>
                        <select
                          id="contact-inquiryType"
                          name="inquiryType"
                          value={values.inquiryType}
                          onChange={(e) => handleFieldChange("inquiryType", e.target.value)}
                          aria-invalid={Boolean(errors.inquiryType)}
                          aria-describedby={errors.inquiryType ? "contact-inquiryType-error" : undefined}
                          className={cn(
                            "mt-2 w-full rounded-[2px] border bg-brand-offwhite/40 px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:bg-brand-white focus:outline-none",
                            errors.inquiryType ? "border-brand-red" : "border-brand-navy/20"
                          )}
                        >
                          {SITE_CONFIG.inquiryTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.inquiryType && (
                          <p id="contact-inquiryType-error" role="alert" className="mt-1.5 text-xs text-brand-red">
                            {errors.inquiryType}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] tracking-[0.12em] text-brand-navy/80 uppercase"
                      >
                        Message <span className="text-brand-red">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={values.message}
                        onChange={(e) => handleFieldChange("message", e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                        placeholder="Share your target vertical (Personal Loans, Auto Insurance, Financial Services), channel focus, and partnership objectives."
                        className={cn(
                          "mt-2 w-full rounded-[2px] border bg-brand-offwhite/40 px-3.5 py-2.5 text-sm text-brand-black placeholder:text-brand-navy/40 focus:border-brand-black focus:bg-brand-white focus:outline-none",
                          errors.message ? "border-brand-red" : "border-brand-navy/20"
                        )}
                      />
                      {errors.message && (
                        <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-brand-red">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 border-t border-brand-navy/12 pt-6 sm:flex-row sm:items-center">
                      <span className="font-mono text-[11px] text-brand-navy/55">
                        * Required fields &middot; Local validation only
                      </span>
                      <Button type="submit" variant="primary" size="lg">
                        Submit Business Inquiry
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
