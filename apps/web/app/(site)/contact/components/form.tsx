"use client";

// apps/web/components/sections/contact-section.tsx
import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@repo/ui/lib/cn";
import { Button } from "../../../../../../packages/ui/src/components/button/Button";

type FieldName =
  "firstName" | "lastName" | "company" | "phone" | "email" | "message";

export type ContactValues = Record<FieldName, string>;

interface FieldConfig {
  name: FieldName;
  label: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  required?: boolean;
  /** Shares a row with the next field on larger screens. */
  half?: boolean;
  multiline?: boolean;
}

export interface ContactDetail {
  label: string;
  value: string;
  /** Makes the value a link, for example "mailto:hello@example.com". */
  href?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: ReactNode;
}

export interface ContactSectionProps {
  title?: ReactNode;
  intro?: ReactNode;
  details?: ContactDetail[];
  socials?: SocialLink[];
  formTitle?: ReactNode;
  formIntro?: ReactNode;
  /** Called with the form values. Replaces the default POST to `endpoint`. */
  onSubmit?: (values: ContactValues) => Promise<void> | void;
  endpoint?: string;
  className?: string;
}

const fields: FieldConfig[] = [
  {
    name: "firstName",
    label: "First Name",
    autoComplete: "given-name",
    required: true,
    half: true,
  },
  {
    name: "lastName",
    label: "Last Name",
    autoComplete: "family-name",
    half: true,
  },
  {
    name: "company",
    label: "Company",
    autoComplete: "organization",
    half: true,
  },
  {
    name: "phone",
    label: "Phone",
    type: "tel",
    autoComplete: "tel",
    half: true,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  { name: "message", label: "Message", multiline: true, required: true },
];

const emptyValues: ContactValues = {
  firstName: "",
  lastName: "",
  company: "",
  phone: "",
  email: "",
  message: "",
};

/** Sets the delay index used by the `stagger-item` utility. */

const fieldClass =
  "w-full border-0 border-b border-ink-900/18 bg-transparent px-0 py-2 text-body text-foreground outline-none transition-colors duration-200 placeholder:text-ink-900/30 focus:border-trust-blue focus:shadow-[0_1px_0_0_var(--color-trust-blue)]";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({
  formTitle = "Tell us about your project",
  formIntro = "Fill in the form and our team will get back to you shortly.",
  onSubmit,
  endpoint = "/api/contact",
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [status, setStatus] = useState<Status>("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const send = async (data: ContactValues) => {
    if (onSubmit) {
      await onSubmit(data);
      return;
    }
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Request failed");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    setIsSubmitting(true);

    // TODO: wire this up to your real registration endpoint.
    await new Promise((resolve) => setTimeout(resolve, 800));

    setIsSubmitting(false);
    try {
      await send(values);
      setValues(emptyValues);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* Form */}
      <div className="animate-fade-up [animation-delay:60ms] lg:col-span-7">
        <div className="rounded-xl border border-trust-blue/12 bg-trust-blue/5 p-xl">
          <h2 className="mb-2 text-h4 font-bold leading-tight tracking-tight text-primary-dark">
            {formTitle}
          </h2>
          <p className="mb-lg text-lg text-content-secondary">{formIntro}</p>

          <form onSubmit={handleSubmit} className="grid gap-lg sm:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.name}
                className={cn(!field.half && "sm:col-span-2")}
              >
                <label
                  htmlFor={field.name}
                  className="mb-1 block text-xs font-semibold text-ink-900/60"
                >
                  {field.label}
                </label>

                {field.multiline ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    rows={4}
                    required={field.required}
                    value={values[field.name]}
                    onChange={handleChange}
                    className={cn(fieldClass, "resize-y")}
                  />
                ) : (
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type ?? "text"}
                    autoComplete={field.autoComplete}
                    required={field.required}
                    value={values[field.name]}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                )}
              </div>
            ))}

            <div className="flex flex-wrap items-center gap-md sm:col-span-2">
              <Button
                type="submit"
                variant={"primary"}
                className="text-white group"
                isLoading={isSubmitting}
                loadingText="Sending..."
              >
                Let's Talk
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Button>

              {status === "sent" && (
                <p
                  role="status"
                  className="animate-fade-up text-small font-medium text-trust-blue-dark"
                >
                  Thank you! We will get back to you shortly.
                </p>
              )}
              {status === "error" && (
                <p
                  role="alert"
                  className="animate-fade-up text-small font-medium text-danger"
                >
                  Something went wrong. Please try again or email us.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
