import { CtaSection } from "@/components/marketing/CtaSection";
import { FooterSection } from "@/components/marketing/FooterSection";
import { LandingNav } from "@/components/marketing/LandingNav";

type PricingShellProps = {
  children: React.ReactNode;
};

export function PricingShell({ children }: PricingShellProps) {
  return (
    <div className="pricing-page">
      <LandingNav />
      <main className="pricing-main">
        {children}
        <CtaSection />
      </main>
      <FooterSection />
    </div>
  );
}
