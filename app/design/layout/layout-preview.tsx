"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import colors from "../../../design/tokens/color.contract.json";
import layout from "../../../design/tokens/layout.contract.json";
import grid from "@/design-system/layout-grid.module.css";
import { ComposerSurface } from "@/components/molecules/ComposerSurface";
import { MessageRow, type MessageRowProps } from "@/components/molecules/MessageRow";
import styles from "./layout-preview.module.css";

const { columns, inlineMarginRem, gapRem } = layout.grid;
const { light, dark } = colors.exploration.themeValues;

const previewTokens = {
  "--hug-layout-columns": columns,
  "--hug-layout-margin-inline": `${inlineMarginRem}rem`,
  "--hug-layout-gap": `${gapRem}rem`,
  "--preview-light-canvas": light["surface.0"],
  "--preview-light-panel": light["surface.1"],
  "--preview-light-ink": light["content.primary"],
  "--preview-light-muted": light["content.secondary"],
  "--preview-light-inverse": light["content.inverse"],
  "--preview-light-guide": light["action.primary.default"],
  "--preview-dark-canvas": dark["surface.0"],
  "--preview-dark-panel": dark["surface.1"],
  "--preview-dark-ink": dark["content.primary"],
  "--preview-dark-muted": dark["content.secondary"],
  "--preview-dark-inverse": dark["content.inverse"],
  "--preview-dark-guide": dark["action.primary.default"]
} as CSSProperties;

type Appearance = "system" | "light" | "dark";
type Composition = "full" | "split" | "nested" | "chat";
type PreviewMessage = MessageRowProps & { id: string };

const sampleMessages: PreviewMessage[] = [
  {
    id: "sample-question",
    speaker: "Chris",
    timestamp: { dateTime: "09:41", label: "9:41 AM" },
    body: "What did you notice on your walk today?"
  },
  {
    id: "sample-answer",
    speaker: "Soren",
    timestamp: { dateTime: "09:42", label: "9:42 AM" },
    body: "I followed the path to the water, where the rain had just let up. The boards were still wet, and every step lifted a little reflection of the sky. I’d walked the same route before, but the lake looked much larger with the far shore hidden.\n\nI sat at the end of the pier and watched a gull lean into the wind. It spent a long time in one place without landing. By the time I got back to the path, the far shore was coming into view again."
  }
];

export function LayoutPreview() {
  const [appearance, setAppearance] = useState<Appearance>("system");
  const [composition, setComposition] = useState<Composition>("full");
  const [showGuides, setShowGuides] = useState(true);
  const [messages, setMessages] = useState<PreviewMessage[]>([]);
  const stream = useRef<HTMLElement>(null);
  const isChat = composition === "chat";
  const isSplit = composition !== "full";

  useEffect(() => {
    if (isChat && messages.length > 0 && stream.current) {
      stream.current.scrollTop = stream.current.scrollHeight;
    }
  }, [isChat, messages.length]);

  function sendPreviewMessage(body: string) {
    const now = new Date();
    const timestamp = {
      dateTime: now.toISOString(),
      label: now.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
    };
    setMessages((current) => [...current, { id: `sent-${current.length}`, speaker: "You", body, timestamp }]);
  }

  return (
    <main
      className={`${styles.preview} ${isChat ? styles.chatPreview : ""}`}
      data-hug-theme={appearance === "system" ? undefined : appearance}
      style={previewTokens}
    >
      <header className={styles.toolbar}>
        <div>
          <h1>Layout foundation</h1>
          <p className="hug-type-metadata">{columns} columns · {inlineMarginRem}rem margins · {gapRem}rem gaps</p>
        </div>
        <div className={`hug-type-label ${styles.options}`}>
          <label>
            Layout
            <select value={composition} onChange={(event) => setComposition(event.target.value as Composition)}>
              <option value="full">Full width</option>
              <option value="split">50/50</option>
              <option value="nested">Nested 50/50</option>
              <option value="chat">Chat session</option>
            </select>
          </label>
          <label>
            Appearance
            <select value={appearance} onChange={(event) => setAppearance(event.target.value as Appearance)}>
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          <label>
            <input type="checkbox" checked={showGuides} onChange={(event) => setShowGuides(event.target.checked)} />
            Grid guides
          </label>
        </div>
      </header>
      <section
        className={`${grid.grid} ${styles.canvas} ${isChat ? styles.chatCanvas : ""}`}
        aria-label="Canvas surface"
      >
        {isChat ? (
          <div className={styles.chat}>
            <section className={`${styles.panel} ${styles.stream}`} aria-labelledby="layout-stream" ref={stream} tabIndex={0}>
              <h2 id="layout-stream">Message stream</h2>
              <p className={`hug-type-metadata ${styles.localHint}`}>Sample conversation. Messages you send stay in this preview.</p>
              <ol aria-live="polite" className={styles.messages}>
                {[...sampleMessages, ...messages].map(({ id, ...message }) => (
                  <li key={id}><MessageRow {...message} /></li>
                ))}
              </ol>
            </section>
            <section className={`${styles.panel} ${styles.composer}`} aria-labelledby="layout-composer">
              <h2 id="layout-composer">Composer</h2>
              <ComposerSurface
                className={styles.composerForm}
                onSend={sendPreviewMessage}
                placeholder="Message"
                primaryActionLabel="Send"
              />
            </section>
          </div>
        ) : (
          <div className={`${styles.composition} ${isSplit ? grid.equalSplit : ""}`}>
            {composition === "nested" ? (
              <div className={`${styles.panel} ${styles.nested} ${grid.equalSplit}`} role="group" aria-label="Panel with nested equal split">
                <div className={styles.inset} role="img" aria-label="First inset surface" />
                <div className={styles.inset} role="img" aria-label="Second inset surface" />
              </div>
            ) : (
              <div className={styles.panel} role="img" aria-label="Empty panel surface" />
            )}
            {isSplit ? <div className={styles.panel} role="img" aria-label="Second panel surface" /> : null}
          </div>
        )}
        {showGuides ? (
          <div aria-hidden="true" className={`${grid.grid} ${styles.guides}`}>
            {Array.from({ length: columns }, (_, index) => <span key={index} />)}
          </div>
        ) : null}
      </section>
    </main>
  );
}
