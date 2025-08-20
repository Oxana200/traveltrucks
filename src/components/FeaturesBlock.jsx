// Показ характеристик-«фіч», тільки якщо вони є у кемпера
export default function FeaturesBlock({ camper }) {
  if (!camper) return null;

  // булеві фічі: показуємо тільки truthy
  const booleanFeatures = [
    ["AC", "Air Conditioning"],
    ["bathroom", "Bathroom"],
    ["kitchen", "Kitchen"],
    ["TV", "TV"],
    ["radio", "Radio"],
    ["refrigerator", "Refrigerator"],
    ["microwave", "Microwave"],
    ["gas", "Gas"],
    ["water", "Water"],
  ].filter(([key]) => camper[key]);

  // текстові характеристики: виводимо значення, якщо є
  const textFeatures = [
    ["transmission", "Transmission"],
    ["engine", "Engine"],
  ].filter(([key]) => camper[key]);

  if (!booleanFeatures.length && !textFeatures.length) return null;

  return (
    <section>
      <h3>Features</h3>

      {!!textFeatures.length && (
        <ul>
          {textFeatures.map(([key, label]) => (
            <li key={key}>
              <strong>{label}:</strong> {String(camper[key])}
            </li>
          ))}
        </ul>
      )}

      {!!booleanFeatures.length && (
        <ul>
          {booleanFeatures.map(([key, label]) => (
            <li key={key}>{label}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
