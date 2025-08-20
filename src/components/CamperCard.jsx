import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../features/favorites/favoritesSlice";
import { formatPrice } from "../utils/formatPrice";

export default function CamperCard({ camper }) {
  const dispatch = useDispatch();
  const favIds = useSelector(s => s.favorites.ids);
  const isFav = favIds.includes(String(camper.id));

  return (
    <div>
      <h3>{camper.name ?? `Camper #${camper.id}`}</h3>
      <p>{camper.location ?? "—"}</p>
      <p>{formatPrice(camper.price)}</p>

      <button onClick={() => dispatch(toggleFavorite(camper.id))}>
        {isFav ? "Remove from favorites" : "Add to favorites"}
      </button>

      <a href={`/catalog/${camper.id}`} target="_blank" rel="noopener noreferrer">
        Show more
      </a>
    </div>
  );
}
