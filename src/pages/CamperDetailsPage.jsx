// src/pages/CamperDetailsPage.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useLocation } from "react-router-dom";
import { fetchCamperById, clearDetails } from "../features/camperDetails/camperDetailsSlice";
import { formatPrice } from "../utils/formatPrice";
import Loader from "../components/Loader";
import FeaturesBlock from "../components/FeaturesBlock";
import DetailsBlock from "../components/DetailsBlock";
import Reviews from "../components/Reviews";
import BookingForm from "../components/BookingForm";
import { extractPhotos } from "../utils/extractPhotos";
import { cancelDetails } from "../api/requestControllers";

export default function CamperDetailsPage() {
  const { id } = useParams();
  const locationRouter = useLocation();
  const dispatch = useDispatch();
  const { entity: camper, status, error } = useSelector((s) => s.camperDetails);

  // простий таб-перемикач: features | reviews
  const [tab, setTab] = useState("features");

  // ініціалізувати таб з хеша #reviews (якщо прийшли з каталогу)
  useEffect(() => {
    if (locationRouter.hash === "#reviews") setTab("reviews");
  }, [locationRouter.hash]);

  useEffect(() => {
    dispatch(fetchCamperById(id));
    return () => {
      cancelDetails();
      dispatch(clearDetails());
    };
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
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Перемичка (таби) — без стилів */}
      <nav role="tablist" aria-label="Details tabs">
        <button
          role="tab"
          id="tab-features"
          aria-controls="panel-features"
          aria-selected={tab === "features"}
          onClick={() => setTab("features")}
          type="button"
        >
          Features
        </button>
        <button
          role="tab"
          id="tab-reviews"
          aria-controls="panel-reviews"
          aria-selected={tab === "reviews"}
          onClick={() => setTab("reviews")}
          type="button"
        >
          Reviews
        </button>
      </nav>

      {/* Вміст табів */}
      <section
        id="panel-features"
        role="tabpanel"
        aria-labelledby="tab-features"
        hidden={tab !== "features"}
      >
        <FeaturesBlock camper={camper} />
        <DetailsBlock camper={camper} />
      </section>

      <section
        id="panel-reviews"
        role="tabpanel"
        aria-labelledby="tab-reviews"
        hidden={tab !== "reviews"}
      >
        <Reviews camper={camper} />
      </section>

      {/* Бронювання як окремий блок (поза табами) */}
      <BookingForm camper={camper} />
    </div>
  );
}
