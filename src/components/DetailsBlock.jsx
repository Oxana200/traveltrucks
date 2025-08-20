// Показ «деталей» (габарити, бак тощо), якщо вони передані бекендом
export default function DetailsBlock({ camper }) {
  if (!camper) return null;

  const details = [
    ["form", "Body type"],
    ["length", "Length"],
    ["width", "Width"],
    ["height", "Height"],
    ["tank", "Tank"],
    ["consumption", "Consumption"],
  ].filter(([key]) => camper[key]);

  if (!details.length) return null;

  return (
    <section>
      <h3>Details</h3>
      <ul>
        {details.map(([key, label]) => (
          <li key={key}>
            <strong>{label}:</strong> {String(camper[key])}
          </li>
        ))}
      </ul>
    </section>
  );
}
