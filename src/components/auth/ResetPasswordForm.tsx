"use client";

import { NavArrow } from "@/components/NavArrow";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import { confirmPasswordReset, verifyPasswordResetCode } from "firebase/auth";
import { authConfig } from "@/config/auth";
import { authMessages } from "@/config/auth-messages";
import { loginWithEmailHref, readPrefillEmail } from "@/lib/auth/email-query";
import { getDrawsyAuth } from "@/lib/auth/firebase";
import { getAuthErrorMessage } from "@/lib/auth/errors";
import { PasswordInput } from "./PasswordInput";

function ResetPasswordFormInner() {
  const params = useSearchParams();
  const code = params.get("oobCode");
  const mode = params.get("mode");
  const returnTo = params.get("returnTo");
  const [email, setEmail] = useState(readPrefillEmail(params));
  const [state, setState] = useState<"checking" | "invalid" | "ready" | "saving" | "done">("checking");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  useEffect(() => {
    if (!code || (mode && mode !== "resetPassword")) return;
    let active = true;
    async function check(value: string) {
      try {
        const address = await verifyPasswordResetCode(getDrawsyAuth(), value);
        if (!active) return;
        setEmail(address);
        setState("ready");
      } catch (err) {
        if (!active) return;
        setError(getAuthErrorMessage(err, "reset"));
        setState("invalid");
      }
    }
    void check(code);
    return () => { active = false; };
  }, [code, mode]);

  async function save(event: FormEvent) {
    event.preventDefault();
    if (state !== "ready" || !code) return;
    if (password.length < authConfig.password.minLength) return setError(authMessages.passwordTooShort);
    if (password !== confirm) return setError(authMessages.passwordMismatch);
    setError("");
    setState("saving");
    try {
      await confirmPasswordReset(getDrawsyAuth(), code, password);
      setPassword("");
      setConfirm("");
      setState("done");
    } catch (err) {
      setError(getAuthErrorMessage(err, "reset"));
      const reason = err instanceof Error && "code" in err ? err.code : "";
      setState(reason === "auth/expired-action-code" || reason === "auth/invalid-action-code" ? "invalid" : "ready");
    }
  }

  if (!code || (mode && mode !== "resetPassword") || state === "invalid") {
    return (
      <div className="auth-form">
        <p role="alert">{error || (code ? authMessages.resetTokenMissing : authMessages.resetViaEmail)}</p>
        <Link className="btn-drawsy-cta" href={loginWithEmailHref(email, authConfig.routes.forgotPassword, { returnTo })}>
          Request a new link
        </Link>
      </div>
    );
  }
  if (state === "checking") return <p role="status">Checking your reset link…</p>;
  if (state === "done") {
    return (
      <div className="auth-form">
        <p role="status">{authMessages.resetSuccess}</p>
        <Link className="btn-drawsy-cta" href={loginWithEmailHref(email, authConfig.routes.login, { returnTo })}>
          <NavArrow direction="back" /> Back to Login
        </Link>
      </div>
    );
  }
  const busy = state === "saving";
  return (
    <form className="auth-form" onSubmit={save}>
      <PasswordInput id="reset-new" name="password" label="New password" autoComplete="new-password"
        required disabled={busy} value={password} onChange={setPassword} />
      <PasswordInput id="reset-confirm" name="confirmPassword" label="Confirm new password"
        placeholder="Confirm Password" autoComplete="new-password" required disabled={busy}
        value={confirm} onChange={setConfirm} />
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={busy} className="btn-drawsy-cta">
        {busy ? "Saving…" : "Reset password"}
      </button>
    </form>
  );
}

function ResetLink() {
  const params = useSearchParams();
  return <ResetPasswordFormInner key={params.toString()} />;
}

export function ResetPasswordForm() {
  return <Suspense fallback={<p role="status">Checking your reset link…</p>}><ResetLink /></Suspense>;
}
