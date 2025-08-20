import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchCamperById, clearDetails } from "../features/camperDetails/camperDetailsSlice";
import { formatPrice } from "../utils/formatPrice";
import Loader from "../components/Loader";

export default function CamperDetailsPage(){
  const { id } = useParams();
  const dispatch = useDispatch();
  const { entity, status, error } = useSelector(s => s.camperDetails);

  useEffect(() => {
    dispatch(fetchCamperById(id));
    return () => dispatch(clearDetails());
  }, [dispatch, id]);

  if (status === "loading") return <Loader />;
  if (error) return <div role="alert">Error: {error}</div>;
  if (!entity) return null;

  return (
    <div>
      <h2>{entity.name ?? `Camper #${entity.id}`}</h2>
      <p>{entity.location}</p>
      <p>{formatPrice(entity.price)}</p>

      {/* Тут пізніше додамо: галерею, характеристики, відгуки, форму бронювання */}
      <button onClick={() => window.alert("Booking successful")}>Book now</button>
    </div>
  );
}
