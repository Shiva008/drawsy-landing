import { notFound } from "next/navigation";
import Preview from "./Preview";
import "../checkout.css";

export const metadata = { title: "Checkout preview", robots: { index: false, follow: false } };

export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <Preview />;
}
