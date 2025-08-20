export default function EmptyState({ title = "Нічого не знайдено", hint }) {
  return (
    <div role="status" aria-live="polite">
      <strong>{title}</strong>
      {hint ? <div style={{ opacity: 0.7 }}>{hint}</div> : null}
    </div>
  );
}
