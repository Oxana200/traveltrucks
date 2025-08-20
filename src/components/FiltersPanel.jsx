import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLocation, setForm, setFeature, resetFilters } from "../features/filters/filtersSlice";
import { resetAndFetchCampers } from "../features/campers/campersSlice";

const featureKeys = ["AC","bathroom","kitchen","TV","radio","refrigerator","microwave","gas","water"];

export default function FiltersPanel() {
  const dispatch = useDispatch();
  const f = useSelector(s => s.filters);

  // локальний стан полів (щоб не тригерити запит на кожен символ)
  const [location, setLoc] = useState(f.location);
  const [form, setFrm] = useState(f.form);
  const [features, setFeatures] = useState(featureKeys.reduce((acc,k)=>({ ...acc, [k]: f[k] }),{}));

  const apply = () => {
    dispatch(setLocation(location));
    dispatch(setForm(form));
    featureKeys.forEach(k => dispatch(setFeature({ key: k, value: !!features[k] })));
    // важливо: перед новим запитом — скинути попередні результати
    dispatch(resetAndFetchCampers());
  };

  const clear = () => {
    dispatch(resetFilters());
    dispatch(resetAndFetchCampers());
    setLoc(""); setFrm(""); setFeatures(featureKeys.reduce((a,k)=>({ ...a, [k]: false }),{}));
  };

  return (
    <div>
      <div>
        <label>Location:&nbsp;
          <input value={location} onChange={e=>setLoc(e.target.value)} placeholder="e.g. Kyiv" />
        </label>
      </div>

      <div>
        <label>Form:&nbsp;
          <select value={form} onChange={e=>setFrm(e.target.value)}>
            <option value="">Any</option>
            <option value="panelTruck">panelTruck</option>
            <option value="fullyIntegrated">fullyIntegrated</option>
            <option value="alcove">alcove</option>
            {/* підстав свої реальні значення form, якщо знаєш із бекенду */}
          </select>
        </label>
      </div>

      <fieldset>
        <legend>Features</legend>
        {featureKeys.map(k => (
          <label key={k} style={{ marginRight: 8 }}>
            <input
              type="checkbox"
              checked={!!features[k]}
              onChange={e=>setFeatures(p=>({ ...p, [k]: e.target.checked }))}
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
