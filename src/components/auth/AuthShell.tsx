import Image from "next/image";
import { AuthNavbar } from "./AuthNavbar";

type AuthShellProps = {
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export function AuthShell({ children, footer }: AuthShellProps) {
  return (
    <div className="auth-page">
      <div className="auth-bg" aria-hidden>
        {["left", "right"].map((side) => (
          <Image
            key={side}
            src="/assets/plans-cloud.png"
            alt=""
            width={1088}
            height={1336}
            sizes="(max-width: 680px) 54vw, 36vw"
            className={`auth-cloud auth-cloud-${side}`}
          />
        ))}
      </div>

      <AuthNavbar />

      <main className="auth-stage">
        <div className="auth-stack">
          <div className="auth-card">
            <div className="auth-card-surface">{children}</div>
          </div>
          {footer ? <div className="auth-footer">{footer}</div> : null}
        </div>
      </main>
    </div>
  );
}
