import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLocation, setForm, setFeature, resetFilters } from "../features/filters/filtersSlice";
import { resetAndFetchCampers } from "../features/campers/campersSlice";
import { CITIES, toLocation } from "../constants/cities";

const featureKeys = ["AC","bathroom","kitchen","TV","radio","refrigerator","microwave","gas","water"];

export default function FiltersPanel() {
  const dispatch = useDispatch();
  const f = useSelector((s) => s.filters);

  const initialCity = useMemo(() => {
    if (!f.location) return "";
    const parts = String(f.location).split(",");
    return parts.length > 1 ? parts[1].trim() : "";
  }, [f.location]);

  const [city, setCity] = useState(initialCity);
  const [form, setFrm] = useState(f.form);
  const [features, setFeatures] = useState(featureKeys.reduce((acc, k) => ({ ...acc, [k]: !!f[k] }), {}));

  const apply = () => {
    dispatch(setLocation(toLocation(city)));
    dispatch(setForm(form));
    featureKeys.forEach((k) => dispatch(setFeature({ key: k, value: !!features[k] })));
    dispatch(resetAndFetchCampers()); // скидання + перша сторінка за новими фільтрами
  };

  const clear = () => {
    dispatch(resetFilters());
    dispatch(resetAndFetchCampers());
    setCity("");
    setFrm("");
    setFeatures(featureKeys.reduce((a, k) => ({ ...a, [k]: false }), {}));
  };

  return (
    <div>
      <div>
        <label>
          Location:&nbsp;
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">Any</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      <div>
        <label>
          Form:&nbsp;
          <select value={form} onChange={(e) => setFrm(e.target.value)}>
            <option value="">Any</option>
            <option value="panelTruck">panelTruck</option>
            <option value="fullyIntegrated">fullyIntegrated</option>
            <option value="alcove">alcove</option>
          </select>
        </label>
      </div>

      <fieldset>
        <legend>Features</legend>
        {featureKeys.map((k) => (
          <label key={k} style={{ marginRight: 8 }}>
            <input
              type="checkbox"
              checked={!!features[k]}
              onChange={(e) => setFeatures((p) => ({ ...p, [k]: e.target.checked }))}
            /> {k}
          </label>
        ))}
      </fieldset>

      <div style={{ marginTop: 8 }}>
        <button onClick={apply}>Apply filters</button>
        <button onClick={clear}>Reset</button>
      </div>
    </div>
  );
}
