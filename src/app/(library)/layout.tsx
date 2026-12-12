import Link from "next/link";
import { LandingNav } from "@/components/marketing/LandingNav";
import "./library.css";

export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return <div className="library">
    <LandingNav />
    <main>{children}</main>
    <footer>
      <Link href="/blog">Blog</Link><Link href="/resources">Resources</Link>
      <Link href="/help">Help</Link><Link href="/about">About</Link>
      <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
      <Link href="/legal">Legal</Link><Link href="/refund-policy">Refunds</Link>
      <Link href="/acceptable-use">Acceptable use</Link>
      <a href="/blog/rss.xml">RSS</a>
    </footer>
  </div>;
}
