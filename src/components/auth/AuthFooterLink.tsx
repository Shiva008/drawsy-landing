"use client";

import { useAuthReturn } from "./useAuthReturn";
import Link from "next/link";

type AuthFooterLinkProps = {
  prompt: string;
  href: string;
  linkLabel: string;
};

export function AuthFooterLink({
  prompt,
  href,
  linkLabel,
}: AuthFooterLinkProps) {
  const query = useAuthReturn();
  return (
    <p>
      {prompt}{" "}
      <Link
        href={href.includes("?") ? href : href + query}
        className="underline decoration-solid underline-offset-2"
      >
        {linkLabel}
      </Link>
    </p>
  );
}
