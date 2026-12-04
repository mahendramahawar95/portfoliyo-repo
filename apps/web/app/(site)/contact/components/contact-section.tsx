"use client";

// apps/web/components/sections/contact-section.tsx
import type {  CSSProperties, ReactNode } from "react";
import { cn } from "@repo/ui/lib/cn";
import { LinkedInIcon } from "../../../../components/icons/LinkedInIcon";
import { FacebookIcon } from "../../../../components/icons/FacebookIcon";
import { TwitterIcon } from "../../../../components/icons/TwitterIcon";
import { InstagramIcon } from "../../../../components/icons/InstagramIcon";
import { ContactForm } from "./form";

type FieldName =
  "firstName" | "lastName" | "company" | "phone" | "email" | "message";

export type ContactValues = Record<FieldName, string>;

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


const defaultDetails: ContactDetail[] = [
  {
    label: "Project enquiries",
    value: "hello@FullstackDev.com",
    href: "mailto:hello@FullstackDev.com",
  },
  {
    label: "Careers",
    value: "careers@FullstackDev.com",
    href: "mailto:careers@FullstackDev.com",
  },
  {
    label: "Working hours",
    value: "Monday – Friday · 9:30 AM – 6:30 PM (IST)",
  },
];

const social = "size-5";

// Replace the links with your real profiles.
const defaultSocials: SocialLink[] = [
  { label: "LinkedIn", href: "#", icon: <LinkedInIcon className={social} /> },
  { label: "Facebook", href: "#", icon: <FacebookIcon className={social} /> },
  { label: "X", href: "#", icon: <TwitterIcon className={social} /> },
  { label: "Instagram", href: "#", icon: <InstagramIcon className={social} /> },
];

/** Sets the delay index used by the `stagger-item` utility. */
const stagger = (index: number) =>
  ({ "--stagger-index": index }) as CSSProperties;

const valueClass =
  "font-display text-body-lg font-semibold tracking-tight text-primary-dark";

export function ContactSection({
  title = "Reach us directly",
  intro = "Prefer email or a call? Use the details below - we typically respond within one business day.",
  details = defaultDetails,
  socials = defaultSocials,
  className,
}: ContactSectionProps) {



  return (
    <section
      aria-label="Contact details and enquiry form"
      className={cn("relative z-1 py-3xl", className)}
    >
      <div className="container">
        <div className="grid gap-2xl lg:grid-cols-12">
          {/* Details */}
          <div className="animate-fade-up lg:col-span-5">
            <h2 className="mb-md text-h4 font-bold leading-tight tracking-tight text-primary-dark">
              {title}
            </h2>
            <p className="mb-xl text-body text-content-secondary">{intro}</p>

            <div>
              {details.map((detail, i) => (
                <div
                  key={detail.label}
                  style={stagger(i)}
                  className="stagger-item border-b border-ink-900/14 py-4 first:border-t"
                >
                  <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-ink-900/42">
                    {detail.label}
                  </span>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className={cn(
                        valueClass,
                        "transition-colors duration-200 hover:text-trust-blue-dark",
                      )}
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <span className={valueClass}>{detail.value}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-xl">
              <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-ink-900/42">
                Follow us
              </span>
              <ul role="list" className="flex gap-3">
                {socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      aria-label={item.label}
                      className="grid size-10 place-items-center rounded-pill border border-ink-900/14 text-ink-900/60 transition duration-300 ease-smooth hover:-translate-y-1 hover:border-trust-blue hover:text-trust-blue-dark"
                    >
                      {item.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
