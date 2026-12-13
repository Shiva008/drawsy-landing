"use client";

import { useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import styles from "./EnterpriseContact.module.css";

export function EnterpriseContact({ href, label }: { href: string; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState("");

  return <>
    <a className="landing-plans-cta" href={href} aria-haspopup="dialog" onClick={event => {
      if (!dialog.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setStatus("");
      dialog.current.showModal();
    }}>{label}</a>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="enterprise-contact-title">
      <form onChange={() => setStatus("")} onSubmit={async event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const field = (key: string) => String(data.get(key) ?? "").trim();
        if (!field("message")) return setStatus("Please describe what your team needs.");
        const body = [
          "Hi Shivam,", "", "I’d like to learn more about Drawsy AI Enterprise.",
          ...(field("company") ? ["Organization: " + field("company")] : []),
          "Reply to: " + field("email"), "", field("message"), "", "Thank you!"
        ].join("\r\n");
        if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "copy") {
          try {
            await navigator.clipboard.writeText(body);
            setStatus("Message copied. Paste it into an email to " + siteConfig.salesEmail + ".");
          } catch {
            setStatus("Copy unavailable. You can select your message and copy it manually.");
          }
          return;
        }
        setStatus("Send the draft in your email app. If it didn’t open, use Copy message.");
        window.location.href = href + "&body=" + encodeURIComponent(body);
      }}>
        <header>
          <h2 id="enterprise-contact-title">Talk to sales</h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
        </header>
        <p>Prepare a draft for <a href={href}>{siteConfig.salesEmail}</a>. You’ll review and send it in your email app.</p>
        <label>Work email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label>Organization (optional)<input name="company" autoComplete="organization" maxLength={80} /></label>
        <label>How can we help?<textarea name="message" required rows={4} maxLength={800} placeholder="Tell us about your team, seats or integration needs." /></label>
        <button className="drawsy-action" type="submit">Open email app</button>
        <button type="submit" value="copy">Copy message</button>
        <p role="status">{status}</p>
      </form>
    </dialog>
  </>;
}
