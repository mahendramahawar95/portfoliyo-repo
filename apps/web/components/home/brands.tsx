import { LogoMarquee } from "@repo/ui";
import { Section } from "../shared/section/section";
import { SectionHeading } from "../shared/section-heading/section-heading";

export default function Marquee() {
  return (
    <Section className="">
      <div className="container">
        <div className="text-center">          
          <SectionHeading
            badge="Trusted Partners"
            align="center"
            descClass="text-h5"
            className="gap-0"
            description="We partner with visionary brands across diverse industries - from e-commerce and healthcare to fintech and real estate. Leading companies trust Fullstack web to shape their digital future."
          />
        </div>
        <div className="mx-auto max-w-default">
          <p className="mb-xl text-center text-kicker font-bold uppercase tracking-kicker text-content-secondary">
            Trusted Partners
          </p>
          <LogoMarquee
            logos={[
              { name: "Partner One", src: "/logo-brand.jpg" },
              {
                name: "Partner Two",
                src: "/logo-brand.jpg",
                href: "https://example.com",
              },
              // ...
            ]}
          />
        </div>
      </div>
    </Section>
  );
}
