import Link from "next/link";
import Image from "next/image";
import { Renewal } from "@/components/account/Renewal";
import "../checkout/checkout.css";
import "./billing.css";

export const metadata = {
  title: "Billing and subscription",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function BillingPage({ searchParams }: {
  searchParams: Promise<{ from?: string; handoff?: string }>;
}) {
  const params = await searchParams;
  return <main className="checkout billing">
    <Link className="checkout-brand" href="/">
      <Image src="/assets/drawsy-mark.svg" alt="" width={32} height={32} /> Drawsy AI
    </Link>
    <section className="checkout-panel billing-card">
      <h1>Manage <span>billing</span></h1>
      <Renewal key={params.handoff || params.from || "direct"} fromCanvas={params.from === "canvas"} expired={!!params.handoff} />
    </section>
  </main>;
}
