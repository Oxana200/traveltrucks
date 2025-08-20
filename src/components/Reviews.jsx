// Відгуки: очікуємо, що у camper.reviews масив об'єктів
// Поля можуть відрізнятись у твоєму бекенді — ми рендеримо обережно
function Stars({ value = 0 }) {
  const v = Math.max(0, Math.min(5, Number(value) || 0));
  return <span aria-label={`rating ${v} of 5`}>{"★".repeat(v)}{"☆".repeat(5 - v)}</span>;
}

export default function Reviews({ camper }) {
  const reviews = Array.isArray(camper?.reviews) ? camper.reviews : [];
  if (!reviews.length) return null;

  return (
    <section>
      <h3>Reviews</h3>
      <ul>
        {reviews.map((r, idx) => (
          <li key={r.id ?? idx}>
            <p><strong>{r.reviewer_name || r.author || "Anonymous"}</strong></p>
            <p><Stars value={r.rating || r.stars} /></p>
            {r.comment || r.review ? <p>{r.comment || r.review}</p> : null}
            {r.date ? <small>{r.date}</small> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
