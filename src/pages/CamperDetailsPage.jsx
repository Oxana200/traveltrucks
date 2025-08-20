import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchCamperById, clearDetails } from "../features/camperDetails/camperDetailsSlice";
import { formatPrice } from "../utils/formatPrice";
import Loader from "../components/Loader";
import FeaturesBlock from "../components/FeaturesBlock";
import DetailsBlock from "../components/DetailsBlock";
import Reviews from "../components/Reviews";
import BookingForm from "../components/BookingForm";
import { extractPhotos } from "../utils/extractPhotos";

export default function CamperDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { entity: camper, status, error } = useSelector((s) => s.camperDetails);

  useEffect(() => {
    dispatch(fetchCamperById(id));
    return () => dispatch(clearDetails());
  }, [dispatch, id]);

  if (status === "loading") return <Loader />;
  if (error) return <div role="alert">Error: {error}</div>;
  if (!camper) return null;

  const photos = extractPhotos(camper);

  return (
    <div>
      <h2>{camper.name ?? `Camper #${camper.id}`}</h2>
      {camper.location ? <p>{camper.location}</p> : null}
      {camper.price != null ? <p>{formatPrice(camper.price)}</p> : null}

      {/* Галерея (працює з різними форматами полів; якщо URL немає — блок не показуємо) */}
      {!!photos.length && (
        <section>
          <h3>Gallery</h3>
          <ul>
            {photos.map((src, i) => (
              <li key={src || i}>
                <img
                  src={src}
                  alt={`camper photo ${i + 1}`}
                  width="240"
                  height="160"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // якщо хост не дозволяє хотлінк — сховаємо зламане зображення
                    e.currentTarget.style.display = "none";
                  }}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {camper.description ? (
        <section>
          <h3>Description</h3>
          <p>{camper.description}</p>
        </section>
      ) : null}

      <FeaturesBlock camper={camper} />
      <DetailsBlock camper={camper} />
      <Reviews camper={camper} />
      <BookingForm camper={camper} />
    </div>
  );
}
