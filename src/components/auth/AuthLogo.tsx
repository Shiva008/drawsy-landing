import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";

type AuthLogoProps = {
  className?: string;
  showWordmark?: boolean;
};

export function AuthLogo({
  className = "auth-nav-brand",
  showWordmark = true,
}: AuthLogoProps) {
  return (
    <Link href="/" className={className} aria-label={brand.name}>
      <Image
        src="/assets/drawsy-mark.svg"
        alt=""
        width={28}
        height={28}
        className="auth-nav-logo-mark"
        loading="eager"
      />
      {showWordmark ? (
        <span className="auth-nav-logo-text">{brand.name}</span>
      ) : null}
    </Link>
  );
}
