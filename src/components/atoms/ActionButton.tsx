import type { ButtonHTMLAttributes, ReactNode } from "react";

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function ActionButton({ children, className = "", variant = "secondary", ...props }: ActionButtonProps) {
  const variants = {
    primary: "border-[var(--hug-color-action-primary-default,var(--blue))] bg-[var(--hug-color-action-primary-default,var(--blue))] text-[color:var(--hug-color-content-inverse,white)]",
    secondary: "border-[var(--line)] bg-[var(--panel)] text-[var(--foreground)]",
    ghost: "border-transparent bg-transparent text-[var(--ink-soft)]"
  };

  return (
    <button
      className={`hug-type-label inline-flex min-h-10 items-center justify-center gap-2 rounded-md border px-3 font-semibold transition enabled:hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--hug-color-focus-ring,var(--blue))] disabled:opacity-50 ${variants[variant]} ${className}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
