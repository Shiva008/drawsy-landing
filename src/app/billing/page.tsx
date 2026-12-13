import Link from "next/link";
import { Renewal } from "@/components/account/Renewal";
import "../checkout/checkout.css";

export const metadata = {
  title: "Subscription renewal",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function BillingPage({ searchParams }: {
  searchParams: Promise<{ from?: string; handoff?: string }>;
}) {
  const params = await searchParams;
  return <main className="checkout">
    <Link className="checkout-brand" href="/">Drawsy AI</Link>
    <section className="checkout-panel result">
      <h1>Subscription <span>renewal</span></h1>
      <Renewal key={params.handoff || params.from || "direct"} fromCanvas={params.from === "canvas"} expired={!!params.handoff} />
    </section>
  </main>;
}
