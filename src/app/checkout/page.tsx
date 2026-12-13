import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { BillingCheckout } from "@/components/account/BillingCheckout";
import "./checkout.css";

export const metadata: Metadata = {
  title: "Secure checkout",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function CheckoutPage() {
  return (
    <main className="checkout">
      <Link className="checkout-brand" href="/">
        <Image src="/assets/drawsy-mark.svg" alt="" width={32} height={32} /> Drawsy AI
      </Link>
      <Suspense fallback={<p role="status">Preparing checkout…</p>}>
        <BillingCheckout />
      </Suspense>
    </main>
  );
}
