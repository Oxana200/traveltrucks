import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetAndFetchCampers, loadMoreCampers } from "../features/campers/campersSlice";
import CamperCard from "../components/CamperCard";
import FiltersPanel from "../components/FiltersPanel";
import LoadMoreButton from "../components/LoadMoreButton";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { cancelList } from "../api/requestControllers";
import CoverImage from "../components/CoverImage";

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { items, status, hasMore, error } = useSelector((s) => s.campers);
  const list = Array.isArray(items) ? items : [];

  useEffect(() => {
    dispatch(resetAndFetchCampers());
    return () => cancelList();
  }, [dispatch]);

  const isLoading = status === "loading";
  const isLoadingMore = status === "loadingMore";
  const isEmpty = !list.length && (status === "succeeded" || status === "idle");

  return (
    <div>
      <h2>Catalog</h2>

      <FiltersPanel />

      {isLoading && <Loader />}

      {isEmpty && !isLoading && (
        <EmptyState title="Нічого не знайдено" hint="Змініть фільтри або локацію." />
      )}

      {error && status === "failed" && (
        <div role="alert" style={{ color: "crimson" }}>
          Помилка: {error}
        </div>
      )}

      {!!list.length && (
        <ul>
          {list.map((c) => (
            <li key={c.id}>
              {/* Обкладинка з першої доступної фотки або фолбек */}
              <CoverImage camper={c} width={260} height={180} />

              {/* Твоя існуюча картка з кнопками / лінками */}
              <CamperCard camper={c} />
            </li>
          ))}
        </ul>
      )}

      {hasMore && (
        <LoadMoreButton
          disabled={isLoadingMore}
          onClick={() => dispatch(loadMoreCampers())}
        />
      )}
    </div>
  );
}
