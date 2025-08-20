import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  resetAndFetchCampers,
  loadMoreCampers,
} from "../features/campers/campersSlice";
import CamperCard from "../components/CamperCard";
import FiltersPanel from "../components/FiltersPanel";
import LoadMoreButton from "../components/LoadMoreButton";
import Loader from "../components/Loader";
import { cancelList } from "../api/requestControllers";

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { items, status, hasMore, error } = useSelector((s) => s.campers);
  const list = Array.isArray(items) ? items : [];

  useEffect(() => {
    dispatch(resetAndFetchCampers());
    // на розмонтуванні — скасувати будь-який активний запит списку
    return () => cancelList();
  }, [dispatch]);

  return (
    <div>
      <h2>Catalog</h2>

      <FiltersPanel />

      {status === "loading" && <Loader />}
      {error && (
        <div role="alert" style={{ color: "crimson" }}>
          Error: {error}
        </div>
      )}
      {!list.length && status === "succeeded" && <div>No results found.</div>}

      <ul>
        {list.map((c) => (
          <li key={c.id}>
            <CamperCard camper={c} />
          </li>
        ))}
      </ul>

      {hasMore && (
        <LoadMoreButton
          disabled={status === "loadingMore"}
          onClick={() => dispatch(loadMoreCampers())}
        />
      )}
    </div>
  );
}
