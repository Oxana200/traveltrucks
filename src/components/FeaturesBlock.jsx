import { FEATURE_ICON_BY_KEY } from "../constants/featureIcons";

const ORDER = ["AC","bathroom","kitchen","TV","radio","refrigerator","microwave","gas","water"];

export default function FeaturesBlock({ camper }) {
  if (!camper) return null;

  const items = ORDER.filter((k) => camper?.[k]);

  if (!items.length) return null;

  return (
    <section>
      <h3>Features</h3>
      <ul>
        {items.map((k) => {
          const Icon = FEATURE_ICON_BY_KEY[k];
          return (
            <li key={k}>
              {Icon ? <Icon width={16} height={16} aria-hidden="true" /> : null}{" "}
              {k}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
