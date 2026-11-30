import { Button } from "@repo/ui";
import { ArrowRight } from "lucide-react";
import { Section } from "../../../../components/shared/section/section";
import { SectionHeading } from "../../../../components/shared/section-heading/section-heading";
import CircleBalloons from "./technologies";
import TiltCard from "../../../../components/animations/TiltCard";
interface Metric {
  value: string;
  label: string;
}

export default function HeroSection() {
  const metrics: Metric[] = [
    { value: "110+", label: "Projects Delivered" },
    { value: "70+", label: "Happy Clients" },
    { value: "6", label: "Core Services" },
  ];
  return (
    <Section className="">
      <div className="container">
        <div className="flex flex-col gap-sm lg:flex-row">
          <div className="section-left w-full lg:w-[40%]">
            <SectionHeading
              badge="About FullstackDev · Est. 2016"
              heading={
                <>Intelligent product engineering for the modern enterprise</>
              }
              description="We design and build scalable digital products with thoughtful UX, clean full-stack engineering, and AI-ready workflows - so ambitious teams can launch faster and grow with confidence."
            />
            <div className="mt-sm flex flex-wrap items-center gap-sm">
              <Button
                variant={"primary"}
                className="text-background sm:w-fit w-full"
              >
                Discus a project
                <ArrowRight className="size-icon" aria-hidden="true" />
              </Button>
              <Button
                variant={"primary"}
                className="text-background sm:w-fit w-full"
              >
                View our services
                <ArrowRight className="size-icon" aria-hidden="true" />
              </Button>
            </div>
            <div
              role="list"
              className="grid mt-lg grid-cols-1 border-t border-ink-900/10 pt-md sm:grid-cols-3 flex-col gap-2  "
            >
              {metrics.map((m) => (
                <div
                  key={m.label}
                  role="listitem"
                  className="max-sm:not-first:border-t max-sm:not-first:border-ink-900/10 max-sm:not-first:pt-2 sm:border-s sm:border-ink-900/10 sm:ps-md sm:nth-[3n+1]:border-s-0 sm:nth-[3n+1]:ps-0"
                >
                  <h4 className="text-h4 primary-dark font-bold leading-none">
                    {m.value}
                  </h4>
                  <span className="text-small text-primary-dark">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="pb-0 lg:pt-lg pt-3xl w-full lg:w-[60%]">
            <TiltCard className="p-0 w-full overflow-visible">
              <CircleBalloons />
            </TiltCard>
          </div>
        </div>
      </div>
    </Section>
  );
}
