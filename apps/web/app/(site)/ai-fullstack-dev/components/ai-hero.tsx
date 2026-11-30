// apps/web/components/sections/ai-hero.tsx
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Button } from "@repo/ui";
import { cn } from "@repo/ui/lib/cn";
import AiOrbitSection from "../../../../components/shared/ai-section/ai-orbit";
import { Section } from "../../../../components/shared/section/section";
import { SectionHeading } from "../../../../components/shared/section-heading/section-heading";
import { ArrowRight } from "lucide-react";

export interface AiSignalCard {
  label: string;
  value: string;
  sub: string;
  /** Position classes inside the visual, for example "bottom-[6%] start-[7%]". */
  position: string;
  /** Float animation class, so the two cards drift out of sync. */
  motion?: string;
}

export interface AiHeroProps {
  badge?: string;
  brandPrefix?: string;
  brandName?: string;
  title?: ReactNode;
  lead?: ReactNode;
  /** Replace the default primary button. */
  primaryCta?: ReactNode;
  secondaryLink?: { label: string; href: string };
  image?: { src: string; alt: string; width: number; height: number };
  signals?: AiSignalCard[];
  capabilities?: string[];
  className?: string;
}

const defaultCapabilities = [
  "Process Automation",
  "Predictive Analytics",
  "AI Driven Development",
  "Generative AI Integration",
  "AI-Embedded Products",
  "RPA Workflows",
];

/** Sets the delay index used by the `stagger-item` utility. */
const stagger = (index: number) =>
  ({ "--stagger-index": index }) as CSSProperties;

function TickerGroup({ items, hidden }: { items: string[]; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex gap-sm  shrink-0 items-center">
      {items.map((label, i) => (
        <li
          key={`${label}-${i}`}
          className="inline-flex border border-border-2 rounded-3xl py-2 items-center gap-3 whitespace-nowrap px-6 text-small font-medium uppercase tracking-widest text-white/60 before:size-1.5 before:rounded-full before:bg-trust-orange"
        >
          {label}
        </li>
      ))}
    </ul>
  );
}

export function AiHero({
  badge = "AI Capabilities",
  brandPrefix = "AI",
  brandName = "Fullstackdev",
  title = "Your AI operating layer for products, operations, and engineering.",
  lead = "We design and deploy practical AI systems that improve execution speed without sacrificing control, quality, or team clarity.",
  primaryCta = (
    <Button variant="primary" className="text-background">
      Explore capabilities
    </Button>
  ),
  secondaryLink = { label: "Talk to an engineer", href: "/contact" },
  capabilities = defaultCapabilities,
  className,
}: AiHeroProps) {
  // One group must be wider than the screen, so repeat the list three times.
  const tickerItems = Array.from({ length: 3 }).flatMap(() => capabilities);

  return (
    <Section
      aria-label={`${brandPrefix} at ${brandName}`}
      className={cn("relative isolate overflow-hidden text-white", className)}
    >
      <div className="container">
        <div className="mx-auto ">
          <div className="grid items-center gap-xl lg:grid-cols-2">
            {/* Copy */}
            <div>
              <SectionHeading
                badgeSecond={true}     
                badge={badge} 
                className="mb-lg!"
                descClass="text-h3 text-white"
                headingClass="text-display"
                description={title}
                heading={
                  <>
                    <span>{brandPrefix}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex translate-y-[0.02em] items-center justify-center text-[0.92em] font-extrabold leading-none text-trust-orange"
                    >
                      @
                    </span>
                    <span className="bg-linear-to-r from-white via-trust-blue via-55% to-trust-orange bg-clip-text bg-no-repeat text-transparent rtl:bg-linear-to-l">
                      {brandName}
                    </span>
                  </>
                }
              />

              <p
                style={stagger(3)}
                className="stagger-item mb-lg  text-body-lg text-white/70"
              >
                {lead}
              </p>

             <div className="flex flex-wrap items-center gap-sm">
              <Button variant={"primary"} className="text-background  w-full sm:w-fit">
                Explore capabilities
                <ArrowRight className="size-icon" aria-hidden="true" />
              </Button>
              <a className="flex gap-2 w-full sm:w-fit "  href="/coontact">
                Talk to an engineer
                <ArrowRight className="size-icon" aria-hidden="true" />
              </a>
            </div>

</div>
            {/* Visual */}
            <AiOrbitSection className="max-w-110" />
          </div>

          {/* Capability ticker */}
          <div
            dir="ltr"
            aria-label="Capability strip"
            className="mt-xl overflow-hidden border-y border-white/10 py-4 mask-[linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]"
          >
            
          </div>
        </div>
      </div>
      <div className="flex w-max bg-secondary/10 animate-marquee hover:[animation-play-state:paused] py-4">
              <TickerGroup items={tickerItems} />
              <TickerGroup items={tickerItems} hidden />
            </div>
    </Section>
  );
}
