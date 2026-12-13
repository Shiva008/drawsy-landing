import { MoveLeft, MoveRight } from "lucide-react";
import styles from "./NavArrow.module.css";

export function NavArrow({ direction = "forward", inline = false }: {
  direction?: "back" | "forward";
  inline?: boolean;
}) {
  const Icon = direction === "back" ? MoveLeft : MoveRight;
  return <Icon aria-hidden="true" className={styles.arrow} data-direction={direction}
    size={inline ? "1.1em" : 20} strokeWidth={2} />;
}
