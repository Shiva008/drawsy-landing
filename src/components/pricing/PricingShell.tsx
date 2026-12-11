import { CtaSection } from "@/components/marketing/CtaSection";
import { FooterSection } from "@/components/marketing/FooterSection";
import { AuthNavbar } from "@/components/auth/AuthNavbar";

type PricingShellProps = {
  children: React.ReactNode;
};

export function PricingShell({ children }: PricingShellProps) {
  return (
    <div className="pricing-page">
      <AuthNavbar />
      <main className="pricing-main">
        {children}
        <CtaSection />
      </main>
      <FooterSection />
    </div>
  );
}
