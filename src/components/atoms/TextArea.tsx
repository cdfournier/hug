import type { ComponentProps } from "react";
import styles from "./text-area.module.css";

export function TextArea({ className = "", ...props }: ComponentProps<"textarea">) {
  return <textarea className={`hug-type-body ${styles.field} ${className}`} {...props} />;
}
