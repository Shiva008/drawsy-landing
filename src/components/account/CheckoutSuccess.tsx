import Image from "next/image";
import { planNames, type PaidPlanId } from "@/lib/billing/plans";
import artwork from "./check-hug.png";
import styles from "./CheckoutSuccess.module.css";

type Props = {
  plan: PaidPlanId;
  email?: string;
  onOpen: () => void;
};

export default function CheckoutSuccess({ plan, email, onOpen }: Props) {
  return (
    <section className={`checkout-panel result ${styles.card}`} aria-labelledby="welcome">
      <Image
        className={styles.mascot}
        src={artwork}
        alt=""
        quality={90}
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        sizes="(max-width: 400px) 80vw, 334px"
      />
      <div role="status">
        <p className={styles.confirmed}>Payment confirmed</p>
        <h1 id="welcome">Welcome to {planNames[plan]}!</h1>
        <p>Your plan is active{email && <> for <b className={styles.email}>{email}</b></>}</p>
      </div>
      <button type="button" className="pay" onClick={onOpen}>Open canvas now</button>
    </section>
  );
}
