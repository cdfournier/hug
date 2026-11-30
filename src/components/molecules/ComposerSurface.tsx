"use client";

import { type FormEvent, type ReactNode, useRef, useState } from "react";
import { ActionButton } from "../atoms/ActionButton";
import { TextArea } from "../atoms/TextArea";

type ComposerSurfaceProps = {
  actions?: ReactNode;
  className?: string;
  onSend?: (message: string) => void;
  primaryActionLabel: string;
  placeholder: string;
  topControl?: ReactNode;
};

export function ComposerSurface({
  actions,
  className = "",
  onSend,
  primaryActionLabel,
  placeholder,
  topControl
}: ComposerSurfaceProps) {
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const message = draft.trim();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!onSend || !message) return;

    onSend(message);
    setDraft("");
    input.current?.focus();
  }

  return (
    <form className={`grid gap-3 rounded-lg border border-[var(--line)] bg-[var(--background)] p-3 ${className}`} onSubmit={submit}>
      {topControl}
      <TextArea
        aria-label={placeholder}
        onChange={(event) => setDraft(event.target.value)}
        placeholder={placeholder}
        ref={input}
        rows={3}
        value={draft}
      />
      <div className={`flex flex-wrap items-center gap-3 ${actions ? "justify-between" : "justify-end"}`}>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
        <ActionButton disabled={Boolean(onSend) && !message} type={onSend ? "submit" : "button"} variant="primary">
          {primaryActionLabel}
        </ActionButton>
      </div>
    </form>
  );
}
