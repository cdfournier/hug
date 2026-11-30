import styles from "./message-row.module.css";

export type MessageRowProps = {
  speaker: string;
  body: string;
  timestamp?: { dateTime: string; label: string };
};

export function MessageRow({ speaker, body, timestamp }: MessageRowProps) {
  return (
    <article className={styles.message}>
      <header className={`hug-type-metadata ${styles.metadata}`}>
        <strong className={styles.speaker}>{speaker}</strong>
        {timestamp ? <time dateTime={timestamp.dateTime}>{timestamp.label}</time> : null}
      </header>
      <div className={`hug-type-body ${styles.body}`}>
        {body.split(/\r?\n(?:[ \t]*\r?\n)+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
    </article>
  );
}
