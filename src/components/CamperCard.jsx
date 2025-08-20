import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { formatPrice } from "../utils/formatPrice";
import { IconStar, IconHeartLine, IconHeartFill, IconHeart } from "../assets/icons";
import { toggleFavorite } from "../features/favorites/favoritesSlice"; // у тебе цей екшен вже є

export default function CamperCard({ camper }) {
  const { id, name, price, rating, location, description } = camper || {};
  const dispatch = useDispatch();

  // підтримуємо обидві можливі структури favorites
  const favState = useSelector((s) => s.favorites?.ids ?? s.favorites ?? []);
  const isFav = Array.isArray(favState) ? favState.includes(id) : !!favState[id];

  const onToggleFav = () => dispatch(toggleFavorite(id));

  // якщо з якоїсь причини файлів line/fill нема — підхопимо одинарну іконку
  const HeartLine = IconHeartLine || IconHeart;
  const HeartFill = IconHeartFill || IconHeart;

  return (
    <article>
      <header style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <h3 style={{ margin: 0, flex: "1 1 auto" }}>{name}</h3>

        <button
          type="button"
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFav}
          onClick={onToggleFav}
          title={isFav ? "Remove from favorites" : "Add to favorites"}
          style={{
            background: "transparent",
            border: "none",
            padding: 0,
            lineHeight: 0,
            cursor: "pointer",
          }}
        >
          {isFav ? (
            <HeartFill width={20} height={20} aria-hidden="true" />
          ) : (
            <HeartLine width={20} height={20} aria-hidden="true" />
          )}
        </button>

        <span>{formatPrice(price)}</span>
      </header>

      <div style={{ marginTop: 4 }}>
        <IconStar width={16} height={16} aria-hidden="true" />{" "}
        <span>{Number(rating ?? 0).toFixed(1)}</span>
        {" • "}
        <span>{location}</span>
      </div>

      {description ? <p style={{ marginTop: 8 }}>{description}</p> : null}

      <div style={{ marginTop: 8 }}>
        <Link to={`/catalog/${id}`} target="_blank" rel="noopener noreferrer">
          Show more
        </Link>
      </div>
    </article>
  );
}
